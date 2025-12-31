// Servidor principal de Colectiva Backend
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import campaignsRouter from './routes/campaigns';
import walletRouter from './routes/wallet';
import qrRouter from './routes/qr';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logger middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`📨 ${req.method} ${req.path}`);
  next();
});

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    message: 'Colectiva Backend está funcionando 🚀',
    network: 'Stellar Testnet',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/campaigns', campaignsRouter);
app.use('/api/wallet', walletRouter);
app.use('/api/qr', qrRouter);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada',
    path: req.path,
  });
});

// Error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('❌ Error:', err.message);
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor',
    message: err.message,
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   🎯 COLECTIVA - Backend DAO                         ║
║                                                       ║
║   🔗 Blockchain:  Stellar (Soroban)                    ║
║   🌐 Servidor:    http://localhost:${PORT}           ║
║   📡 API:         http://localhost:${PORT}/api       ║
║   ❤️  Health:      http://localhost:${PORT}/health   ║
║                                                       ║
║   ✅ Sistema simulado listo para funcionar           ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝

📋 Rutas disponibles:
   GET    /api/campaigns              - Listar campañas
   GET    /api/campaigns/:id          - Ver campaña
   POST   /api/campaigns              - Crear campaña
   POST   /api/campaigns/:id/join     - Unirse a campaña
   POST   /api/campaigns/:id/vote/*   - Votar
   POST   /api/wallet/create          - Crear wallet
   POST   /api/wallet/connect         - Conectar wallet
   POST   /api/qr/validate            - Validar QR

💡 Base de datos simulada cargada con ejemplos
🤖 IA de negociación lista
🔐 Smart contracts simulados en Stellar (Soroban)
  `);
});

export default app;

