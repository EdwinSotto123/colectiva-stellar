// Rutas para campañas
import { Router, Request, Response } from 'express';
import campaignService from '../services/campaignService';
import aiNegotiationService from '../services/aiNegotiationService';
import voteService from '../services/voteService';
import qrService from '../services/qrService';

const router = Router();

/**
 * GET /api/campaigns
 * Obtiene todas las campañas con filtros opcionales
 */
router.get('/', async (req: Request, res: Response) => {
  try {
    const { status, category, userId } = req.query;
    
    const campaigns = campaignService.getAllCampaigns({
      status: status as any,
      category: category as string,
      userId: userId as string,
    });

    res.json({
      success: true,
      data: campaigns,
      total: campaigns.length,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/campaigns/:id
 * Obtiene una campaña específica
 */
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const campaign = campaignService.getCampaign(req.params.id);
    
    if (!campaign) {
      return res.status(404).json({
        success: false,
        error: 'Campaña no encontrada',
      });
    }

    res.json({
      success: true,
      data: campaign,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/campaigns
 * Crea una nueva campaña
 */
router.post('/', async (req: Request, res: Response) => {
  try {
    const {
      productName,
      category,
      imageUrl,
      creatorId,
      creatorQuantity,
      targetPrice,
      priceRetail,
      minParticipants,
      maxParticipants,
      deadlineDays,
      description,
    } = req.body;

    const deadline = new Date(Date.now() + deadlineDays * 24 * 60 * 60 * 1000);

    const campaign = await campaignService.createNewCampaign({
      productName,
      category,
      imageUrl,
      creatorId,
      creatorQuantity,
      targetPrice,
      priceRetail,
      minParticipants,
      maxParticipants,
      deadline,
      description,
    });

    res.status(201).json({
      success: true,
      data: campaign,
      message: '¡Campaña creada exitosamente! 🎉',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/campaigns/:id/join
 * Unirse a una campaña
 */
router.post('/:id/join', async (req: Request, res: Response) => {
  try {
    const { userId, quantity } = req.body;
    
    const campaign = await campaignService.joinCampaign(
      req.params.id,
      userId,
      quantity
    );

    res.json({
      success: true,
      data: campaign,
      message: '¡Te has unido a la campaña! 🎉',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/campaigns/:id/ai-negotiate
 * Inicia negociación con IA
 */
router.post('/:id/ai-negotiate', async (req: Request, res: Response) => {
  try {
    const result = await aiNegotiationService.initiateFullProcess(req.params.id);
    
    res.json({
      success: true,
      data: result,
      message: '🤖 Negociación IA completada',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/campaigns/:id/vote/location
 * Vota por una ubicación
 */
router.post('/:id/vote/location', async (req: Request, res: Response) => {
  try {
    const { userId, locationId } = req.body;
    
    const vote = await voteService.voteForLocation(
      req.params.id,
      userId,
      locationId
    );

    res.json({
      success: true,
      data: vote,
      message: '🗳️ Voto registrado exitosamente',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/campaigns/:id/vote/provider
 * Vota por un proveedor
 */
router.post('/:id/vote/provider', async (req: Request, res: Response) => {
  try {
    const { userId, providerId } = req.body;
    
    const vote = await voteService.voteForProvider(
      req.params.id,
      userId,
      providerId
    );

    res.json({
      success: true,
      data: vote,
      message: '🗳️ Voto registrado exitosamente',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/campaigns/:id/votes/location
 * Obtiene resultados de votación de ubicación
 */
router.get('/:id/votes/location', async (req: Request, res: Response) => {
  try {
    const result = voteService.getLocationVoteResult(req.params.id);
    
    if (!result) {
      return res.status(404).json({
        success: false,
        error: 'No hay votación de ubicación activa',
      });
    }

    res.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/campaigns/:id/votes/provider
 * Obtiene resultados de votación de proveedor
 */
router.get('/:id/votes/provider', async (req: Request, res: Response) => {
  try {
    const result = voteService.getProviderVoteResult(req.params.id);
    
    if (!result) {
      return res.status(404).json({
        success: false,
        error: 'No hay votación de proveedor activa',
      });
    }

    res.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/campaigns/:id/generate-qr
 * Genera QR para retiro
 */
router.post('/:id/generate-qr', async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;
    
    const qrCode = await qrService.generatePickupQR(req.params.id, userId);

    res.json({
      success: true,
      data: qrCode,
      message: '🔲 QR generado exitosamente',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/campaigns/:id/cancel
 * Cancela una campaña
 */
router.post('/:id/cancel', async (req: Request, res: Response) => {
  try {
    const campaign = await campaignService.cancelCampaign(req.params.id);

    res.json({
      success: true,
      data: campaign,
      message: 'Campaña cancelada y fondos reembolsados',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/campaigns/statistics
 * Obtiene estadísticas generales
 */
router.get('/stats/general', async (req: Request, res: Response) => {
  try {
    const stats = campaignService.getStatistics();

    res.json({
      success: true,
      data: stats,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

export default router;

