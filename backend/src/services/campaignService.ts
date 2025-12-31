// Servicio para gestión de campañas
import { Campaign, CampaignStatus, Participant, User } from '../types';
import { db, createCampaign, updateCampaign, getCampaignById, getAllCampaigns } from '../db/mock';
import blockchainService from './blockchainService';
import { v4 as uuidv4 } from 'uuid';

class CampaignService {
  
  /**
   * Crea una nueva campaña
   */
  async createNewCampaign(data: {
    productName: string;
    category: string;
    imageUrl: string;
    creatorId: string;
    creatorQuantity: number;
    targetPrice: number;
    priceRetail: number;
    minParticipants: number;
    maxParticipants: number;
    deadline: Date;
    description: string;
  }): Promise<Campaign> {
    console.log(`🚀 Creando campaña: ${data.productName}`);
    
    // Deploy contratos en blockchain
    const campaignId = uuidv4();
    const escrowAddress = await blockchainService.deployEscrowContract(campaignId, data.targetPrice * data.minParticipants);
    const contractAddress = await blockchainService.deployDAOContract(campaignId);
    
    // Obtener info del creador
    const creator = db.users.get(data.creatorId);
    if (!creator) {
      throw new Error('Usuario creador no encontrado');
    }

    // Realizar depósito inicial del creador
    const depositAmount = data.creatorQuantity * data.targetPrice;
    const depositTx = await blockchainService.depositToEscrow(
      creator.walletAddress,
      escrowAddress,
      depositAmount,
      campaignId
    );

    // Crear participante inicial (el creador)
    const initialParticipant: Participant = {
      userId: creator.id,
      userName: creator.name,
      walletAddress: creator.walletAddress,
      quantity: data.creatorQuantity,
      amountPaid: depositAmount,
      transactionHash: depositTx.hash,
      joinedAt: new Date(),
      hasVoted: false,
      hasPickedUp: false,
    };

    const campaign: Campaign = {
      id: campaignId,
      productName: data.productName,
      category: data.category,
      imageUrl: data.imageUrl,
      creatorId: data.creatorId,
      creatorQuantity: data.creatorQuantity,
      targetPrice: data.targetPrice,
      priceRetail: data.priceRetail,
      minParticipants: data.minParticipants,
      maxParticipants: data.maxParticipants,
      currentParticipants: 1,
      totalQuantity: data.creatorQuantity,
      deadline: data.deadline,
      description: data.description,
      status: 'active',
      contractAddress,
      escrowAddress,
      totalEscrowed: depositAmount,
      participants: [initialParticipant],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    createCampaign(campaign);
    console.log(`✅ Campaña creada exitosamente: ${campaign.id}`);
    
    return campaign;
  }

  /**
   * Un usuario se une a una campaña
   */
  async joinCampaign(
    campaignId: string,
    userId: string,
    quantity: number
  ): Promise<Campaign> {
    console.log(`👤 Usuario ${userId} uniéndose a campaña ${campaignId} con ${quantity} unidades`);
    
    const campaign = getCampaignById(campaignId);
    if (!campaign) {
      throw new Error('Campaña no encontrada');
    }

    if (campaign.status !== 'active') {
      throw new Error('La campaña no está activa');
    }

    if (campaign.currentParticipants >= campaign.maxParticipants) {
      throw new Error('La campaña ya alcanzó el máximo de participantes');
    }

    const user = db.users.get(userId);
    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    // Verificar que el usuario no esté ya participando
    const alreadyParticipating = campaign.participants.some(p => p.userId === userId);
    if (alreadyParticipating) {
      throw new Error('Ya estás participando en esta campaña');
    }

    // Realizar depósito
    const depositAmount = quantity * campaign.targetPrice;
    const depositTx = await blockchainService.depositToEscrow(
      user.walletAddress,
      campaign.escrowAddress,
      depositAmount,
      campaignId
    );

    // Agregar participante
    const newParticipant: Participant = {
      userId: user.id,
      userName: user.name,
      walletAddress: user.walletAddress,
      quantity,
      amountPaid: depositAmount,
      transactionHash: depositTx.hash,
      joinedAt: new Date(),
      hasVoted: false,
      hasPickedUp: false,
    };

    const updatedParticipants = [...campaign.participants, newParticipant];
    const newTotalQuantity = campaign.totalQuantity + quantity;
    const newCurrentParticipants = campaign.currentParticipants + 1;
    const newTotalEscrowed = campaign.totalEscrowed + depositAmount;

    // Verificar si se alcanzó el mínimo o máximo
    let newStatus: CampaignStatus = campaign.status;
    if (newCurrentParticipants >= campaign.minParticipants && newCurrentParticipants < campaign.maxParticipants) {
      newStatus = 'funding'; // Suficientes participantes pero aún puede crecer
    }
    if (newCurrentParticipants >= campaign.maxParticipants) {
      newStatus = 'ai-negotiating'; // Máximo alcanzado, iniciar negociación
      console.log(`🎯 Campaña ${campaignId} alcanzó el máximo. Iniciando IA...`);
    }

    const updated = updateCampaign(campaignId, {
      participants: updatedParticipants,
      currentParticipants: newCurrentParticipants,
      totalQuantity: newTotalQuantity,
      totalEscrowed: newTotalEscrowed,
      status: newStatus,
    });

    console.log(`✅ Usuario unido exitosamente. Total participantes: ${newCurrentParticipants}`);
    return updated!;
  }

  /**
   * Obtiene todas las campañas
   */
  getAllCampaigns(filter?: {
    status?: CampaignStatus;
    category?: string;
    userId?: string;
  }): Campaign[] {
    let campaigns = getAllCampaigns();

    if (filter?.status) {
      campaigns = campaigns.filter(c => c.status === filter.status);
    }

    if (filter?.category) {
      campaigns = campaigns.filter(c => c.category === filter.category);
    }

    if (filter?.userId) {
      campaigns = campaigns.filter(c => 
        c.participants.some(p => p.userId === filter.userId)
      );
    }

    return campaigns;
  }

  /**
   * Obtiene una campaña por ID
   */
  getCampaign(id: string): Campaign | undefined {
    return getCampaignById(id);
  }

  /**
   * Actualiza el estado de una campaña
   */
  async updateCampaignStatus(
    campaignId: string,
    newStatus: CampaignStatus
  ): Promise<Campaign> {
    console.log(`🔄 Actualizando estado de campaña ${campaignId} a ${newStatus}`);
    
    const updated = updateCampaign(campaignId, { status: newStatus });
    if (!updated) {
      throw new Error('Campaña no encontrada');
    }

    console.log(`✅ Estado actualizado`);
    return updated;
  }

  /**
   * Cancela una campaña y reembolsa a todos
   */
  async cancelCampaign(campaignId: string): Promise<Campaign> {
    console.log(`❌ Cancelando campaña ${campaignId}...`);
    
    const campaign = getCampaignById(campaignId);
    if (!campaign) {
      throw new Error('Campaña no encontrada');
    }

    // Preparar reembolsos
    const refunds = campaign.participants.map(p => ({
      address: p.walletAddress,
      amount: p.amountPaid,
    }));

    // Ejecutar reembolsos en blockchain
    await blockchainService.refundEscrow(campaign.escrowAddress, refunds);

    // Actualizar estado
    const updated = updateCampaign(campaignId, {
      status: 'refunded',
    });

    console.log(`✅ Campaña cancelada y fondos reembolsados`);
    return updated!;
  }

  /**
   * Completa una campaña
   */
  async completeCampaign(campaignId: string): Promise<Campaign> {
    console.log(`✅ Completando campaña ${campaignId}...`);
    
    const campaign = getCampaignById(campaignId);
    if (!campaign) {
      throw new Error('Campaña no encontrada');
    }

    if (!campaign.selectedProvider) {
      throw new Error('No hay proveedor seleccionado');
    }

    // Liberar fondos al proveedor (simulado)
    const providerAddress = '0x' + campaign.selectedProvider.id; // Simulado
    await blockchainService.releaseEscrow(
      campaign.escrowAddress,
      providerAddress,
      campaign.totalEscrowed
    );

    const updated = updateCampaign(campaignId, {
      status: 'completed',
    });

    console.log(`✅ Campaña completada`);
    return updated!;
  }

  /**
   * Obtiene estadísticas de campañas
   */
  getStatistics() {
    const campaigns = getAllCampaigns();
    
    return {
      total: campaigns.length,
      active: campaigns.filter(c => c.status === 'active').length,
      completed: campaigns.filter(c => c.status === 'completed').length,
      totalEscrowed: campaigns.reduce((sum, c) => sum + c.totalEscrowed, 0),
      totalParticipants: campaigns.reduce((sum, c) => sum + c.currentParticipants, 0),
      averageSavings: campaigns.reduce((sum, c) => {
        const savings = ((c.priceRetail - c.targetPrice) / c.priceRetail) * 100;
        return sum + savings;
      }, 0) / campaigns.length,
    };
  }
}

export default new CampaignService();

