# 🎯 COLECTIVA - Plataforma DAO de Compras Colectivas

> **🏆 Ideatón Fin de Año – Powered by Stellar**

**Del retail al mayorista: Compramos juntos, ahorramos todos**

Colectiva es una plataforma DAO que democratiza el acceso a precios mayoristas para pequeños comerciantes en Perú, utilizando inteligencia artificial para negociación automática, smart contracts en **Stellar (Soroban)** para transparencia total y centros de acopio comunitarios para logística eficiente.

---

## 🌟 Características Principales

- ✅ **Smart Contracts en Stellar (Soroban)**: Escrow automático, votaciones DAO on-chain
- ✅ **Pagos en USDC sobre Stellar**: Transacciones ultra-rápidas (~5 seg) y fees mínimas
- ✅ **IA para Negociación**: Sistema automático que cotiza con múltiples proveedores
- ✅ **Votación Democrática**: Proporcional a la cantidad comprada (1 unidad = 1 voto)
- ✅ **QR Codes Cifrados**: Sistema seguro de retiro en centros de acopio
- ✅ **Freighter Wallet**: Integración con wallet oficial de Stellar
- ✅ **Ahorro Real**: 25-40% descuento vs retail tradicional

---

## 📁 Estructura del Proyecto

```
COLECTIVA/
├── frontend/          # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/    # Componentes UI (shadcn/ui)
│   │   ├── pages/         # Páginas (Landing, Dashboard, etc.)
│   │   └── lib/           # Utilidades
│   └── package.json
│
├── backend/           # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── services/      # Lógica de negocio
│   │   ├── routes/        # API REST
│   │   ├── db/            # Base de datos simulada
│   │   └── index.ts       # Servidor principal
│   └── package.json
│
└── contracts/         # Smart Contracts en Rust (Stellar/Soroban)
    ├── contracts/
    │   ├── escrow/        # Gestión de depósitos
    │   ├── dao_vote/      # Sistema de votación
    │   └── campaign/      # Orquestador principal
    └── Cargo.toml
```

---

## 🚀 Inicio Rápido

### Requisitos previos

- Node.js 18+ y npm/pnpm
- (Opcional) Rust + Soroban CLI para compilar contratos

### 1. Backend

```bash
cd backend

# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# O usar el script de Windows
start.bat
```

El backend estará corriendo en `http://localhost:3001`

### 2. Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Modo desarrollo
npm run dev
```

El frontend estará corriendo en `http://localhost:5173`

### 3. Contratos (Opcional - Solo para desarrollo real)

```bash
cd contracts

# Compilar contratos Soroban
cargo build --target wasm32-unknown-unknown --release

# Tests
cargo test
```

---

## 🎬 Cómo Funciona - Flujo Completo

### Paso 1: Crear Campaña (Día 1-3)
María crea una campaña pidiendo 5 sacos de arroz a S/83 cada uno. Deposita S/415 en el escrow smart contract.

### Paso 2: Sumar Comunidad (Día 4-6)
Otros 27 bodegueros se unen, cada uno comprando entre 1-10 sacos. Meta: 50 participantes mínimo.

### Paso 3: IA Negocia (Día 7)
Cuando se alcanza la meta, la IA automáticamente:
- Contacta 5+ proveedores mayoristas
- Recibe cotizaciones
- Calcula scores (precio 50% + reputación 30% + tiempo 20%)
- Recomienda el mejor

### Paso 4: Votación DAO - Centro de Acopio (Día 8)
Los participantes votan democráticamente dónde recibir el pedido:
- Cada saco = 1 voto
- María con 5 sacos = 5 votos
- Timelock de 24h
- Todo registrado on-chain

### Paso 5: Votación DAO - Proveedor (Día 9)
Se vota cuál proveedor elegir de los cotizados por la IA.

### Paso 6: Entrega (Día 10-12)
- Smart contract libera fondos al proveedor
- Proveedor entrega al centro de acopio
- Coordinador local valida calidad

### Paso 7: Retiro con QR (Día 13)
Cada participante recibe un QR code cifrado con:
- Su cantidad de producto
- Ubicación de retiro
- Firma digital
- Válido por 7 días

---

## 🏗️ Arquitectura Técnica

### Frontend (React + TypeScript)
- **Framework**: Vite + React 18
- **UI**: shadcn/ui + Tailwind CSS
- **Routing**: React Router
- **State**: React hooks
- **Notifications**: Sonner

### Backend (Node.js + Express)
- **Runtime**: Node.js 20+
- **Framework**: Express.js
- **Language**: TypeScript
- **Blockchain**: Stellar (Soroban)
- **QR**: qrcode library con cifrado AES-256

### Smart Contracts (Rust/Soroban)
- **Network**: Stellar Testnet
- **Contratos**:
  1. `EscrowContract`: Gestión de depósitos y liberación (USDC)
  2. `DAOVoteContract`: Sistema de votación proporcional
  3. `CampaignContract`: Orquestador del flujo completo

### Base de Datos
- **Desarrollo**: En memoria (simulado)
- **Producción**: PostgreSQL recomendado

---

## 📊 API Endpoints

### Campañas
```
GET    /api/campaigns                 - Listar campañas
GET    /api/campaigns/:id             - Ver campaña específica
POST   /api/campaigns                 - Crear nueva campaña
POST   /api/campaigns/:id/join        - Unirse a campaña
POST   /api/campaigns/:id/ai-negotiate   - Iniciar negociación IA
POST   /api/campaigns/:id/vote/location  - Votar centro de acopio
POST   /api/campaigns/:id/vote/provider  - Votar proveedor
GET    /api/campaigns/stats/general   - Estadísticas
```

### Wallet
```
POST   /api/wallet/create             - Crear wallet (Account Abstraction)
POST   /api/wallet/connect            - Conectar wallet existente
GET    /api/wallet/:userId            - Info de wallet
POST   /api/wallet/:userId/convert    - Convertir PEN/XLM → USDC
```

### QR Codes
```
POST   /api/qr/validate               - Validar QR en centro de acopio
GET    /api/qr/:campaignId/:userId    - Obtener QR del usuario
POST   /api/qr/generate-all/:campaignId  - Generar QRs para todos
```

---

## 🔐 Seguridad

### Smart Contracts
- ✅ **Reentrancy protection** en todas las funciones críticas
- ✅ **Access control**: Solo contratos autorizados pueden ejecutar acciones
- ✅ **Timelock**: 24h de espera en votaciones
- ✅ **Emergency pause**: Mecanismo de parada de emergencia
- ✅ **Overflow protection**: SafeMath en operaciones

### Backend
- ✅ **QR Codes cifrados** con AES-256
- ✅ **Firmas digitales** en QR codes
- ✅ **CORS configurado** correctamente
- ✅ **Input validation** en todas las rutas

### Blockchain
- ✅ **Escrow automático**: Fondos bloqueados hasta condiciones cumplidas
- ✅ **Refund automático**: Si no se alcanza meta, reembolso instantáneo
- ✅ **Transparencia total**: Todas las transacciones on-chain

---

## 💡 Casos de Uso

### Para Bodegueros
- **Ahorro**: 25-40% descuento en compras vs retail
- **Tiempo**: 20 minutos/semana vs 3+ horas buscando proveedores
- **Confianza**: Smart contracts eliminan fraude
- **Margen**: Aumenta de 15% a 28% en promedio

### Para Proveedores
- **Pedidos grandes**: 30-50 clientes en una sola venta
- **Pago garantizado**: USDC en escrow, sin riesgo cambiario
- **Menos logística**: Una entrega vs 30 entregas
- **Sin cobranza**: Pago adelantado en escrow

### Para Coordinadores Locales
- **Ingreso extra**: 2% comisión por operación
- **Bajo riesgo**: No compran inventario
- **Impacto local**: Ayudan a su comunidad
- **Red**: Se vuelven referentes del barrio

---

## 📈 Métricas e Impacto

### Métricas Simuladas (Demo)
- 👥 **500+ bodegueros** activos
- 💰 **S/190,000** ahorrados en total
- 📦 **50 campañas/mes** exitosas
- ⭐ **95%** satisfacción

### Impacto Social (Proyección)
- 💵 **+S/380/mes** ahorro promedio por bodeguero
- 📊 **+13%** aumento en margen de ganancia
- ⏰ **10h/mes** tiempo ahorrado
- 🏆 **Inclusión financiera** vía blockchain

---

## 🛠️ Tecnologías

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- Lucide Icons

### Backend
- Node.js
- Express.js
- TypeScript
- qrcode
- UUID
- Crypto (AES-256)

### Blockchain
- Stellar (Soroban)
- Rust
- Cargo
- Soroban CLI
- Freighter Wallet

---

## 📚 Documentación Adicional

- [Backend README](./backend/README.md) - Guía completa del backend
- [Contracts README](./contracts/README.md) - Documentación de smart contracts
- [Frontend README](./frontend/README.md) - Guía del frontend

---

## 🤝 Contribuir

1. Fork el repositorio
2. Crea tu feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: amazing feature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 🗺️ Roadmap

### Fase 1: MVP (Actual) ✅
- [x] Landing page y dashboard
- [x] Smart contracts simulados
- [x] Sistema DAO de votación
- [x] IA para negociación (simulado)
- [x] QR codes para retiro

### Fase 2: Piloto Real (Q1 2025)
- [ ] Deploy contratos a Stellar Testnet
- [ ] Integración real con Freighter Wallet
- [ ] 50 bodegueros en San Juan de Lurigancho
- [ ] 3 proveedores verificados

### Fase 3: Expansión (Q2-Q3 2025)
- [ ] 500 bodegueros en Lima Metropolitana
- [ ] 10 coordinadores locales
- [ ] App móvil (React Native)
- [ ] IA real con GPT-4

### Fase 4: Escalamiento (Q4 2025)
- [ ] Expansión a otras ciudades de Perú
- [ ] 5,000 bodegueros
- [ ] Token de gobernanza $COLECTIVA
- [ ] Marketplace descentralizado

---


### Stack Tecnológico Completo

```
Frontend:    React + TypeScript + Vite + Tailwind + shadcn/ui
Backend:     Node.js + Express + TypeScript
Blockchain:  Stellar + Soroban (Rust)
Database:    In-memory (PostgreSQL en producción)
DevOps:      Git + npm + Cargo
AI:          Simulado (GPT-4 en producción)
Security:    AES-256 + Digital Signatures + Smart Contract Audits
Wallet:      Freighter (oficial de Stellar)
```

---

**¿Listo para revolucionar el comercio minorista en Perú?** 🇵🇪

Inicia el proyecto y comienza a ahorrar! 💰

