# 📜 Colectiva - Smart Contracts (Stellar/Soroban)

Contratos inteligentes en **Rust** para **Stellar (Soroban)** que potencian la plataforma DAO de compras colectivas.

> **🏆 Ideatón Fin de Año – Powered by Stellar**
> Proyecto construido para el hackathon de Stellar.

## 🏗️ Arquitectura de Contratos

### 1. **Escrow Contract** (`contracts/escrow/`)
Gestiona los depósitos y liberación de fondos en **USDC sobre Stellar**.

**Funciones principales:**
- `deposit()` - Depositar USDC al escrow
- `release()` - Liberar fondos al proveedor (después de votación)
- `refund()` - Reembolsar a participantes (si no se alcanza mínimo)
- `get_campaign_balance()` - Consultar balance del escrow

**Características:**
- ✅ Protección contra reentrancy
- ✅ Timelock de 24h después de votación
- ✅ Emergency pause
- ✅ Eventos on-chain para tracking

---

### 2. **DAO Vote Contract** (`contracts/dao_vote/`)
Gestiona las votaciones democráticas de la plataforma.

**Funciones principales:**
- `create_vote()` - Iniciar nueva votación
- `cast_vote()` - Registrar voto de participante
- `finalize_vote()` - Cerrar votación y declarar ganador
- `get_voting_power()` - Obtener poder de voto de participante

**Características:**
- ✅ Voto proporcional (cantidad = poder de voto)
- ✅ Un voto por participante
- ✅ Timestamps de inicio/fin
- ✅ Eventos de cada voto on-chain

---

### 3. **Campaign Contract** (`contracts/campaign/`)
Contrato principal que orquesta toda la campaña.

**Funciones principales:**
- `create_campaign()` - Crear nueva campaña
- `join_campaign()` - Unirse como participante
- `update_status()` - Cambiar estado de campaña
- `get_campaign()` - Consultar información

**Estados posibles:**
- `Active` - Activa, aceptando participantes
- `Funding` - Mínimo alcanzado, aún abierta
- `AINegotiating` - IA negociando con proveedores
- `VotingLocation` - Votando centro de acopio
- `VotingProvider` - Votando proveedor
- `InDelivery` - Proveedor entregando
- `ReadyPickup` - Listo para retiro
- `Completed` - Completada
- `Cancelled` / `Refunded`

---

## 🔗 Interacción entre Contratos

```
┌─────────────────────┐
│  Campaign Contract  │
│   (Orchestrator)    │
└──────────┬──────────┘
           │
           ├──────────┐
           │          │
           ▼          ▼
┌──────────────┐  ┌─────────────┐
│   Escrow     │  │  DAO Vote   │
│  Contract    │  │  Contract   │
│  (USDC)      │  │  (Voting)   │
└──────────────┘  └─────────────┘
```

---

## 🛠️ Desarrollo

### Requisitos

- **Rust** 1.74+
- **Soroban CLI** 21.0+
- **Stellar Laboratory** para testing

### Instalación

```bash
# Instalar Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Agregar target WASM
rustup target add wasm32-unknown-unknown

# Instalar Soroban CLI
cargo install --locked soroban-cli

# Verificar instalación
soroban version
```

### Compilación

```bash
cd contracts

# Compilar todos los contratos
cargo build --target wasm32-unknown-unknown --release

# Los WASM compilados estarán en:
# target/wasm32-unknown-unknown/release/*.wasm
```

### Tests

```bash
# Ejecutar tests unitarios
cargo test

# Con output detallado
cargo test -- --nocapture
```

---

## 🚀 Deployment

### Testnet (Stellar Testnet)

```bash
# 1. Crear cuenta en testnet
soroban keys generate --global alice
soroban keys fund alice --network testnet

# 2. Deploy escrow contract
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/colectiva_escrow.wasm \
  --source alice \
  --network testnet

# 3. Verificar en Stellar Laboratory
# https://laboratory.stellar.org
```

### Invocar funciones

```bash
# Ejemplo: Crear campaña
soroban contract invoke \
  --id CAMPAIGN_CONTRACT_ID \
  --source alice \
  --network testnet \
  -- create_campaign \
  --creator GCREATOR_ADDRESS \
  --product_name "arroz50kg" \
  --category "alimentos" \
  --target_price 830000000 \
  --price_retail 1000000000 \
  --min_participants 30 \
  --max_participants 50 \
  --deadline_days 7 \
  --initial_quantity 5
```

---

## 📊 Costos Estimados

| Función | Fee Estimado |
|---------|--------------|
| create_campaign | ~100 XLM stroops |
| deposit | ~50 XLM stroops |
| cast_vote | ~30 XLM stroops |
| release | ~80 XLM stroops |

> Las fees en Stellar son extremadamente bajas (~$0.00001 por transacción)

---

## 📚 Eventos Emitidos

### CampaignCreated
```rust
topics: ("c_create", campaign_id)
data: (creator: Address, product_name: Symbol)
```

### Deposited
```rust
topics: ("deposited", campaign_id)
data: (participant: Address, amount: i128)
```

### VoteCast
```rust
topics: ("v_cast", campaign_id)
data: (voter: Address, option_id: u32, voting_power: i128)
```

### FundsReleased
```rust
topics: ("released", campaign_id)
data: (provider: Address, amount: i128)
```

---

## 🔗 Recursos Stellar

- [Freighter Wallet](https://www.freighter.app) - Wallet oficial
- [Stellar Laboratory](https://laboratory.stellar.org) - Testing
- [Soroban SDK Docs](https://developers.stellar.org/docs/smart-contracts)
- [Ejemplos Soroban](https://github.com/stellar/soroban-examples)
- [USDC en Stellar](https://www.circle.com/en/usdc/stellar)

---

## 🙋 FAQ

**P: ¿Por qué Stellar y no Ethereum?**  
R: Stellar ofrece transacciones ultra-rápidas (~5 seg), fees casi nulas (~$0.00001), y soporte nativo para USDC.

**P: ¿Los contratos son upgradeable?**  
R: Sí, Soroban soporta upgrades mediante patrón de proxy.

**P: ¿Cómo se manejan los pagos en USDC?**  
R: USDC está disponible nativamente en Stellar via Circle. Los contratos interactúan con el token asset directamente.

---

**⚠️ NOTA**: Este proyecto fue desarrollado para la Ideatón Fin de Año – Powered by Stellar. Los contratos están implementados de forma realista pero la integración completa con Stellar mainnet requiere configuración adicional.
