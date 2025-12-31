# 🚀 INICIO RÁPIDO - COLECTIVA

Guía para levantar todo el sistema en **5 minutos**.

---

## ⚡ Opción 1: Script Automático (Recomendado para Windows)

### Paso 1: Abrir terminal en la raíz del proyecto

```bash
cd C:\Users\usuario\Desktop\COLECTIVA
```

### Paso 2: Ejecutar el script

```bash
start-all.bat
```

Esto iniciará automáticamente:
- ✅ Backend en `http://localhost:3001`
- ✅ Frontend en `http://localhost:5173`

---

## 🔧 Opción 2: Manual (Si prefieres control total)

### Terminal 1: Backend

```bash
cd backend
npm install
npm run dev
```

El backend estará en `http://localhost:3001`

### Terminal 2: Frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend estará en `http://localhost:5173`

---

## 🎯 ¿Cómo verificar que todo funciona?

### 1. Backend Health Check

Abre en tu navegador:
```
http://localhost:3001/health
```

Deberías ver:
```json
{
  "status": "ok",
  "message": "Colectiva Backend está funcionando 🚀",
  "network": "Stellar Testnet"
}
```

### 2. Ver campañas en API

```
http://localhost:3001/api/campaigns
```

Deberías ver JSON con las campañas de ejemplo.

### 3. Frontend

Abre:
```
http://localhost:5173
```

Deberías ver el landing page de Colectiva con el héroe y toda la info.

---

## 🎨 Navegación en el Frontend

1. **Landing Page** → `http://localhost:5173/`
   - Click en "Comenzar Gratis" o "Ver Demo"

2. **Dashboard** → Verás:
   - ✅ Indicador "Backend Online" (verde) en la esquina
   - ✅ Campañas cargadas desde el backend
   - ✅ Botón "Crear Campaña"

3. **Crear Campaña** → Click en "Crear Campaña"
   - Selecciona un producto (ej: Arroz Paisana)
   - Define cantidad (ej: 5 sacos)
   - Configura plazo (ej: 7 días)
   - Click en "Depositar y Publicar"
   - 🎉 Verás toast: "Creando campaña en blockchain..."

---

## 🔍 Pruebas Rápidas

### Crear una campaña

1. Ve a Dashboard
2. Click "Crear Campaña"
3. Selecciona "Arroz Paisana 50kg"
4. Cantidad: 5 sacos
5. Click "Continuar" hasta el final
6. Click "Depositar S/415 y Publicar"
7. Espera 2 segundos (simula deploy de contrato)
8. ✅ Verás tu campaña en el Dashboard

### Ver campaña existente

1. En Dashboard, click en cualquier card de campaña
2. Verás el detalle con:
   - Progreso
   - Participantes
   - Opciones de votación (si aplica)

### Votar (si hay votación activa)

1. Abre campaña "Azúcar Cartavio" (tiene votación de ubicación)
2. Verás 3 opciones de centros de acopio
3. Click "Votar"
4. ✅ Tu voto se registra en blockchain

---

## 📊 Datos de Ejemplo Pre-cargados

El backend viene con:
- ✅ **Usuario**: María López (bodeguera de SJL)
- ✅ **10 campañas** en diferentes estados:
  - 3 activas
  - 2 en votación
  - 1 lista para retiro
  - 4 variadas
- ✅ **Votaciones activas** en campañas 2 y 3
- ✅ **Transacciones** blockchain simuladas

---

## 🛠️ Comandos Útiles

### Backend

```bash
# Modo desarrollo (auto-reload)
npm run dev

# Build para producción
npm run build

# Iniciar producción
npm start

# Tests
npm test
```

### Frontend

```bash
# Modo desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

---

## 🔥 Features Activos

### Backend Simulado
- ✅ API REST completa
- ✅ Smart contracts (Stellar/Soroban simulado)
- ✅ Sistema DAO de votación
- ✅ IA de negociación
- ✅ QR codes cifrados
- ✅ Escrow automático
- ✅ USDC sobre Stellar

### Frontend Conectado
- ✅ Consumo de API real
- ✅ Loading states
- ✅ Error handling
- ✅ Toast notifications
- ✅ Indicador de backend online/offline
- ✅ Simulación de blockchain

---

## ⚠️ Troubleshooting

### ❌ "Backend no disponible"

**Problema**: El frontend muestra "Backend Offline"

**Solución**:
1. Verifica que el backend esté corriendo en puerto 3001
2. Abre `http://localhost:3001/health`
3. Si no responde, reinicia el backend:
   ```bash
   cd backend
   npm run dev
   ```

### ❌ "Error al cargar campañas"

**Problema**: El frontend no carga campañas

**Solución**:
1. Verifica que el backend esté en puerto 3001
2. Revisa la consola del navegador (F12)
3. El frontend automáticamente usará datos de fallback si el backend no responde

### ❌ Puerto 3001 en uso

**Problema**: `Error: listen EADDRINUSE: address already in use :::3001`

**Solución**:
```bash
# Windows: Matar proceso en puerto 3001
netstat -ano | findstr :3001
taskkill /PID [número_de_pid] /F
```

### ❌ Puerto 5173 en uso

**Problema**: Vite no puede iniciar en 5173

**Solución**:
- Vite automáticamente usará el siguiente puerto disponible (5174, 5175, etc.)
- Mira la terminal para ver el puerto asignado

---

## 📱 Flujo Completo de Demo

### Escenario: María crea una campaña de arroz

```
1. Frontend → Dashboard
   ↓
2. Click "Crear Campaña"
   ↓
3. Selecciona "Arroz Paisana 50kg"
   ↓
4. Define: 5 sacos, precio S/83, 7 días, 30-50 participantes
   ↓
5. Click "Depositar S/415 y Publicar"
   ↓
6. Frontend → POST /api/campaigns
   ↓
7. Backend → Simula deploy de contrato en Stellar (Soroban)
   ↓
8. Backend → Simula depósito en escrow (USDC)
   ↓
9. Backend → Crea campaña en BD
   ↓
10. Frontend → Muestra toast "Campaña creada 🎉"
    ↓
11. Frontend → Redirect a Dashboard
    ↓
12. Dashboard → Muestra nueva campaña con estado "Activa"
```

---

## 🎓 Para Entender el Código

### Arquitectura

```
Frontend (React)
    ↓ HTTP REST
Backend (Node.js)
    ↓ (simulado)
Smart Contracts (Rust/Soroban)
    ↓ (simulado)
Stellar Blockchain
```

### Archivos Clave

**Frontend:**
- `src/lib/api.ts` → Cliente API
- `src/hooks/useCampaigns.ts` → Lógica de campañas
- `src/hooks/useWallet.ts` → Lógica de wallet
- `src/pages/Dashboard.tsx` → Dashboard principal
- `src/pages/CreateCampaign.tsx` → Crear campaña

**Backend:**
- `src/index.ts` → Servidor Express
- `src/services/campaignService.ts` → Lógica de campañas
- `src/services/blockchainService.ts` → Simulación blockchain
- `src/services/voteService.ts` → Sistema DAO
- `src/db/mock.ts` → Base de datos en memoria

**Contracts:**
- `contracts/escrow/src/lib.rs` → Contrato de escrow
- `contracts/dao_vote/src/lib.rs` → Contrato de votación
- `contracts/campaign/src/lib.rs` → Contrato principal

---

## 🌟 Próximos Pasos

1. ✅ Explorar todas las páginas del frontend
2. ✅ Probar crear una campaña
3. ✅ Ver las APIs en `http://localhost:3001/api/*`
4. ✅ Revisar el código de los smart contracts en `/contracts/contracts/`
5. ✅ Leer el README principal para entender la arquitectura completa

---

## 💡 Tips para la Demo

- El backend simula delays de blockchain (1-3 segundos) para realismo
- Las transacciones generan hashes reales (simulados)
- Los QR codes están cifrados con AES-256
- Las votaciones son proporcionales (cantidad comprada = poder de voto)
- El escrow es completamente automático

---

## 📞 ¿Problemas?

Si algo no funciona:
1. Verifica que Node.js esté instalado (`node --version`)
2. Asegúrate de estar en la carpeta correcta
3. Revisa que los puertos 3001 y 5173 estén libres
4. Lee los logs en las terminales del backend y frontend

---

**¡Listo para impresionar! 🚀**

El sistema está completamente funcional y simula todo el flujo de blockchain.

