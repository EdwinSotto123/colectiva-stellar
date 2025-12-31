// Rutas para gestión de QR codes
import { Router, Request, Response } from 'express';
import qrService from '../services/qrService';

const router = Router();

/**
 * POST /api/qr/validate
 * Valida y usa un QR code en el centro de acopio
 */
router.post('/validate', async (req: Request, res: Response) => {
  try {
    const { qrData, coordinatorId } = req.body;

    if (!qrData || !coordinatorId) {
      return res.status(400).json({
        success: false,
        error: 'QR data y coordinator ID son requeridos',
      });
    }

    const result = await qrService.validateAndUseQR(qrData, coordinatorId);

    if (!result.valid) {
      return res.status(400).json({
        success: false,
        ...result,
      });
    }

    res.json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/qr/:campaignId/:userId
 * Obtiene el QR code de un usuario para una campaña
 */
router.get('/:campaignId/:userId', async (req: Request, res: Response) => {
  try {
    const { campaignId, userId } = req.params;

    const qrCode = qrService.getQRCode(campaignId, userId);

    if (!qrCode) {
      return res.status(404).json({
        success: false,
        error: 'QR code no encontrado',
      });
    }

    res.json({
      success: true,
      data: qrCode,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/qr/generate-all/:campaignId
 * Genera QR codes para todos los participantes de una campaña
 */
router.post('/generate-all/:campaignId', async (req: Request, res: Response) => {
  try {
    const qrCodes = await qrService.generateAllQRsForCampaign(req.params.campaignId);

    res.json({
      success: true,
      data: qrCodes,
      message: `🔲 ${qrCodes.length} QR codes generados`,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});

export default router;

