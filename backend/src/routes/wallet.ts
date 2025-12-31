// Rutas para gestión de wallets
import { Router, Request, Response } from 'express';
import walletService from '../services/walletService';

const router = Router();

/**
 * POST /api/wallet/create
 * Crea una nueva wallet con Account Abstraction
 */
router.post('/create', async (req: Request, res: Response) => {
  try {
    const { name, email, phone } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        error: 'El nombre es requerido',
      });
    }

    const result = await walletService.createWallet({ name, email, phone });

    res.status(201).json({
      success: true,
      data: result,
      message: '👛 Wallet creada exitosamente',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/wallet/connect
 * Conecta una wallet existente
 */
router.post('/connect', async (req: Request, res: Response) => {
  try {
    const { walletAddress, name, email, phone } = req.body;

    if (!walletAddress || !name) {
      return res.status(400).json({
        success: false,
        error: 'Wallet address y nombre son requeridos',
      });
    }

    const result = await walletService.connectWallet(walletAddress, {
      name,
      email,
      phone,
    });

    res.json({
      success: true,
      data: result,
      message: '🔗 Wallet conectada exitosamente',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/wallet/:userId
 * Obtiene información de wallet de un usuario
 */
router.get('/:userId', async (req: Request, res: Response) => {
  try {
    const wallet = await walletService.getWallet(req.params.userId);

    if (!wallet) {
      return res.status(404).json({
        success: false,
        error: 'Wallet no encontrada',
      });
    }

    res.json({
      success: true,
      data: wallet,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/wallet/:userId/balance
 * Obtiene el balance de un usuario
 */
router.get('/:userId/balance', async (req: Request, res: Response) => {
  try {
    const balance = await walletService.getBalance(req.params.userId);

    if (!balance) {
      return res.status(404).json({
        success: false,
        error: 'Usuario no encontrado',
      });
    }

    res.json({
      success: true,
      data: balance,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/wallet/:userId/convert
 * Convierte moneda fiat a USDC
 */
router.post('/:userId/convert', async (req: Request, res: Response) => {
  try {
    const { amount, from } = req.body;

    if (!amount || !from) {
      return res.status(400).json({
        success: false,
        error: 'Amount y from son requeridos',
      });
    }

    if (!['SOL', 'PEN'].includes(from)) {
      return res.status(400).json({
        success: false,
        error: 'Moneda no soportada. Use SOL o PEN',
      });
    }

    const result = await walletService.convertToUSDC(
      req.params.userId,
      amount,
      from
    );

    res.json({
      success: true,
      data: result,
      message: '💱 Conversión exitosa',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/wallet/:userId/transactions
 * Obtiene historial de transacciones
 */
router.get('/:userId/transactions', async (req: Request, res: Response) => {
  try {
    const transactions = await walletService.getTransactionHistory(req.params.userId);

    res.json({
      success: true,
      data: transactions,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/wallet/user/:userId
 * Obtiene información del usuario
 */
router.get('/user/:userId', async (req: Request, res: Response) => {
  try {
    const user = walletService.getUser(req.params.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Usuario no encontrado',
      });
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/wallet/address/:walletAddress
 * Obtiene usuario por dirección de wallet
 */
router.get('/address/:walletAddress', async (req: Request, res: Response) => {
  try {
    const user = walletService.getUserByWallet(req.params.walletAddress);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Usuario no encontrado',
      });
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

export default router;

