// Servicio para generación de QR codes de retiro
import { QRCode } from '../types';
import { db, getCampaignById } from '../db/mock';
import { v4 as uuidv4 } from 'uuid';
import QRCodeGenerator from 'qrcode';
import { createCipheriv, createDecipheriv, randomBytes } from 'crypto';

class QRService {
  private algorithm = 'aes-256-cbc';
  private secretKey = Buffer.from('12345678901234567890123456789012'); // 32 bytes para AES-256
  private iv = randomBytes(16);

  /**
   * Genera un QR code para retiro de productos
   */
  async generatePickupQR(
    campaignId: string,
    userId: string
  ): Promise<QRCode> {
    console.log(`🔲 Generando QR para retiro - Usuario: ${userId}, Campaña: ${campaignId}`);
    
    const campaign = getCampaignById(campaignId);
    if (!campaign) {
      throw new Error('Campaña no encontrada');
    }

    if (campaign.status !== 'ready-pickup' && campaign.status !== 'completed') {
      throw new Error('La campaña aún no está lista para retiro');
    }

    const participant = campaign.participants.find(p => p.userId === userId);
    if (!participant) {
      throw new Error('No eres participante de esta campaña');
    }

    if (participant.hasPickedUp) {
      throw new Error('Ya has retirado tu pedido');
    }

    // Crear datos cifrados para el QR
    const qrData = {
      campaignId,
      userId,
      userName: participant.userName,
      productName: campaign.productName,
      quantity: participant.quantity,
      pickupLocation: campaign.selectedLocation?.name || 'Centro de Acopio',
      pickupAddress: campaign.selectedLocation?.address || 'Dirección',
      validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 días
      generatedAt: new Date(),
      signature: this.generateSignature(campaignId, userId),
    };

    const encryptedData = this.encrypt(JSON.stringify(qrData));
    
    // Generar imagen QR
    const qrImage = await QRCodeGenerator.toDataURL(encryptedData, {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      width: 400,
      margin: 2,
      color: {
        dark: '#6366F1', // Color primary de la app
        light: '#FFFFFF',
      },
    });

    const qrCode: QRCode = {
      id: uuidv4(),
      campaignId,
      userId,
      quantity: participant.quantity,
      productName: campaign.productName,
      pickupLocation: campaign.selectedLocation?.name || 'Centro de Acopio',
      validUntil: qrData.validUntil,
      used: false,
      qrData: encryptedData,
      qrImage,
    };

    db.qrCodes.set(qrCode.id, qrCode);
    
    console.log(`✅ QR generado exitosamente: ${qrCode.id}`);
    return qrCode;
  }

  /**
   * Valida y procesa un QR code en el centro de acopio
   */
  async validateAndUseQR(qrData: string, coordinatorId: string): Promise<{
    valid: boolean;
    message: string;
    pickupInfo?: any;
  }> {
    console.log(`🔍 Validando QR code...`);
    
    try {
      // Descifrar datos
      const decryptedData = this.decrypt(qrData);
      const data = JSON.parse(decryptedData);

      // Verificar firma
      const expectedSignature = this.generateSignature(data.campaignId, data.userId);
      if (data.signature !== expectedSignature) {
        return {
          valid: false,
          message: '❌ QR code inválido o manipulado',
        };
      }

      // Verificar expiración
      const validUntil = new Date(data.validUntil);
      if (validUntil < new Date()) {
        return {
          valid: false,
          message: '❌ QR code expirado',
        };
      }

      // Buscar QR en base de datos
      const qrCodes = Array.from(db.qrCodes.values());
      const qrCode = qrCodes.find(
        qr => qr.campaignId === data.campaignId && qr.userId === data.userId
      );

      if (!qrCode) {
        return {
          valid: false,
          message: '❌ QR code no encontrado en el sistema',
        };
      }

      if (qrCode.used) {
        return {
          valid: false,
          message: `❌ Este QR ya fue usado el ${qrCode.usedAt?.toLocaleDateString('es-ES')}`,
        };
      }

      // Marcar como usado
      qrCode.used = true;
      qrCode.usedAt = new Date();
      db.qrCodes.set(qrCode.id, qrCode);

      // Actualizar participante
      const campaign = getCampaignById(data.campaignId);
      if (campaign) {
        const updatedParticipants = campaign.participants.map(p => 
          p.userId === data.userId ? { ...p, hasPickedUp: true } : p
        );
        
        campaign.participants = updatedParticipants;
        db.campaigns.set(campaign.id, campaign);
      }

      console.log(`✅ QR validado y marcado como usado`);

      return {
        valid: true,
        message: '✅ Retiro autorizado',
        pickupInfo: {
          userName: data.userName,
          productName: data.productName,
          quantity: data.quantity,
          pickupLocation: data.pickupLocation,
        },
      };
    } catch (error) {
      console.error('Error validando QR:', error);
      return {
        valid: false,
        message: '❌ Error al procesar QR code',
      };
    }
  }

  /**
   * Obtiene el QR de un usuario para una campaña
   */
  getQRCode(campaignId: string, userId: string): QRCode | undefined {
    const qrCodes = Array.from(db.qrCodes.values());
    return qrCodes.find(qr => qr.campaignId === campaignId && qr.userId === userId);
  }

  /**
   * Genera todos los QR codes cuando una campaña está lista
   */
  async generateAllQRsForCampaign(campaignId: string): Promise<QRCode[]> {
    console.log(`🔲 Generando QRs para todos los participantes de campaña ${campaignId}`);
    
    const campaign = getCampaignById(campaignId);
    if (!campaign) {
      throw new Error('Campaña no encontrada');
    }

    const qrCodes: QRCode[] = [];

    for (const participant of campaign.participants) {
      const qr = await this.generatePickupQR(campaignId, participant.userId);
      qrCodes.push(qr);
    }

    console.log(`✅ ${qrCodes.length} QR codes generados`);
    return qrCodes;
  }

  // Métodos de cifrado
  private encrypt(text: string): string {
    const cipher = createCipheriv(this.algorithm, this.secretKey, this.iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return this.iv.toString('hex') + ':' + encrypted;
  }

  private decrypt(text: string): string {
    const parts = text.split(':');
    const iv = Buffer.from(parts.shift()!, 'hex');
    const encryptedText = parts.join(':');
    const decipher = createDecipheriv(this.algorithm, this.secretKey, iv);
    let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  }

  private generateSignature(campaignId: string, userId: string): string {
    // Firma simple (en producción usaría HMAC o similar)
    return Buffer.from(`${campaignId}-${userId}-colectiva-2025`).toString('base64');
  }
}

export default new QRService();

