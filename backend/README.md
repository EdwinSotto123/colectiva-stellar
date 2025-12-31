# 🎯 Colectiva - Backend

Backend simulado para la plataforma DAO de compras colectivas en Perú.

## 🚀 Características

- ✅ **Smart Contracts simulados** en Stellar (Soroban)
- ✅ **Votaciones DAO** proporcionales a cantidad comprada
- ✅ **IA para negociación** con proveedores
- ✅ **QR Codes cifrados** para retiro seguro
- ✅ **Account Abstraction** para fácil onboarding
- ✅ **Escrow automático** con reembolsos
- ✅ **API REST completa**

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build para producción
npm run build
npm start
```

## 🌐 Endpoints principales

### Campañas

```
GET    /api/campaigns              - Listar todas las campañas
GET    /api/campaigns/:id          - Obtener una campaña
POST   /api/campaigns              - Crear nueva campaña
POST   /api/campaigns/:id/join     - Unirse a una campaña
POST   /api/campaigns/:id/ai-negotiate  - Iniciar negociación IA
POST   /api/campaigns/:id/vote/location  - Votar por centro de acopio
POST   /api/campaigns/:id/vote/provider  - Votar por proveedor
```

### Wallet

```
POST   /api/wallet/create          - Crear wallet con Account Abstraction
POST   /api/wallet/connect         - Conectar wallet existente
GET    /api/wallet/:userId         - Info de wallet
GET    /api/wallet/:userId/balance - Balance
POST   /api/wallet/:userId/convert - Convertir PEN/XLM a USDC
```

### QR Codes

```
POST   /api/qr/validate            - Validar QR en centro de acopio
GET    /api/qr/:campaignId/:userId - Obtener QR del usuario
POST   /api/qr/generate-all/:campaignId - Generar QRs para todos
```

## 🔧 Arquitectura

```
backend/
├── src/
│   ├── services/          # Lógica de negocio
│   │   ├── blockchainService.ts    # Interacción con Stellar
│   │   ├── campaignService.ts      # Gestión de campañas
│   │   ├── voteService.ts          # Sistema DAO de votación
│   │   ├── aiNegotiationService.ts # IA para cotizaciones
│   │   ├── qrService.ts            # Generación de QR
│   │   └── walletService.ts        # Gestión de wallets
│   ├── routes/            # Endpoints de API
│   ├── types/             # TypeScript types
│   ├── db/                # Base de datos simulada
│   └── index.ts           # Servidor principal
```

## 💡 Ejemplo de uso

### Crear una campaña

```bash
curl -X POST http://localhost:3001/api/campaigns \
  -H "Content-Type: application/json" \
  -d '{
    "productName": "Arroz Paisana 50kg",
    "category": "Alimentos",
    "imageUrl": "https://...",
    "creatorId": "user-maria-001",
    "creatorQuantity": 5,
    "targetPrice": 83,
    "priceRetail": 120,
    "minParticipants": 30,
    "maxParticipants": 50,
    "deadlineDays": 7,
    "description": "Arroz de calidad para SJL"
  }'
```

### Unirse a una campaña

```bash
curl -X POST http://localhost:3001/api/campaigns/1/join \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-maria-001",
    "quantity": 3
  }'
```

## 🔐 Simulación de Blockchain

El sistema simula completamente:

- **Despliegue de contratos** en Stellar (Soroban)
- **Transacciones** con hashes reales
- **Escrow automático** con depósitos y liberación
- **Votaciones on-chain** con registros inmutables
- **Account Abstraction** para UX sin fricciones
- **Conversión de monedas** (PEN/XLM → USDC)

## 🤖 IA de Negociación

La IA simula:

1. Contactar 5+ proveedores mayoristas
2. Recibir cotizaciones con variación realista
3. Calcular scores basados en:
   - Precio (50%)
   - Reputación (30%)
   - Tiempo de entrega (20%)
4. Recomendar el mejor proveedor

## 🗳️ Sistema DAO

- **Voto proporcional**: 1 unidad comprada = 1 voto
- **Dos votaciones**:
  1. Centro de acopio (ubicación)
  2. Proveedor (después de IA)
- **Transparencia total**: Todos los votos en blockchain
- **Timelock**: 24h de votación

## 🔲 QR Codes

- **Cifrado AES-256** con datos de:
  - Usuario
  - Cantidad de producto
  - Ubicación de retiro
  - Firma digital
- **Validación en centro de acopio**
- **Uso único**: No reutilizable
- **Expiración**: 7 días

## 📊 Base de datos simulada

La BD en memoria incluye:

- ✅ Usuario de ejemplo (María López)
- ✅ 10 campañas con diferentes estados
- ✅ Votaciones activas
- ✅ Transacciones blockchain

## 🌟 Features avanzados

- **Auto-refund**: Si no se alcanza el mínimo, reembolso automático
- **Auto-release**: Al confirmar entrega, pago automático al proveedor
- **Reputation system**: Score 0-100 por usuario
- **Notifications**: Sistema de notificaciones (mock)
- **Multi-moneda**: Soporte PEN, XLM, USDC

## 🔗 Integración con Frontend

El backend está diseñado para trabajar con el frontend React en `../frontend`.

```bash
# En frontend/.env
VITE_API_URL=http://localhost:3001/api
```

## 📝 Notas importantes

⚠️ **Este es un sistema simulado** para demostración. En producción:

- Usar una base de datos real (PostgreSQL/MongoDB)
- Conectar a Stellar real (mainnet)
- Implementar autenticación JWT
- Rate limiting y seguridad
- Deploy real de contratos Soroban (Rust)
- IA real con GPT-4 o similar

## 🛠️ Tecnologías

- **Node.js + TypeScript**
- **Express.js** para API REST
- **Stellar** (simulado) para blockchain
- **Soroban** (contratos simulados)
- **QRCode** para generación de códigos
- **Crypto** para cifrado

## 👥 Contribuir

1. Fork el repositorio
2. Crea tu feature branch
3. Commit tus cambios
4. Push al branch
5. Abre un Pull Request

## 📄 Licencia

MIT License - Ver LICENSE para más detalles

---

Hecho con ❤️ para democratizar el acceso a precios mayoristas en Perú

