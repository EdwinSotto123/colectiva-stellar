//! # COLECTIVA - Escrow Contract
//! 
//! Contrato de escrow para gestionar depósitos y liberación de fondos en campañas.
//! Network: Stellar (Soroban)
//!
//! ## Funcionalidades:
//! - Depositar USDC al escrow
//! - Liberar fondos al proveedor (después de votación DAO)
//! - Reembolsar a participantes si no se alcanza el mínimo

#![no_std]
use soroban_sdk::{
    contract, contractimpl, contracttype, contracterror,
    Address, Env, Symbol, Vec, Map, symbol_short,
    log, token,
};

// ==================== TIPOS ====================

#[contracttype]
#[derive(Clone)]
pub struct EscrowData {
    pub campaign_id: u64,
    pub total_deposited: i128,
    pub is_released: bool,
    pub is_refunded: bool,
}

#[contracttype]
pub enum DataKey {
    Admin,
    CampaignContract,
    UsdcToken,
    IsPaused,
    CampaignBalance(u64),
    ParticipantDeposit(u64, Address),
    EscrowData(u64),
}

// ==================== ERRORES ====================

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum EscrowError {
    ContractPaused = 1,
    InvalidAmount = 2,
    AlreadyDeposited = 3,
    NotAuthorized = 4,
    AlreadyReleased = 5,
    AlreadyRefunded = 6,
    NoFundsToRelease = 7,
    CampaignNotFound = 8,
}

// ==================== EVENTOS ====================

fn emit_deposited(env: &Env, campaign_id: u64, participant: &Address, amount: i128) {
    let topics = (symbol_short!("deposited"), campaign_id);
    env.events().publish(topics, (participant.clone(), amount));
}

fn emit_released(env: &Env, campaign_id: u64, provider: &Address, amount: i128) {
    let topics = (symbol_short!("released"), campaign_id);
    env.events().publish(topics, (provider.clone(), amount));
}

fn emit_refunded(env: &Env, campaign_id: u64, participant: &Address, amount: i128) {
    let topics = (symbol_short!("refunded"), campaign_id);
    env.events().publish(topics, (participant.clone(), amount));
}

// ==================== CONTRATO ====================

#[contract]
pub struct EscrowContract;

#[contractimpl]
impl EscrowContract {
    /// Inicializa el contrato de escrow
    /// 
    /// # Arguments
    /// * `admin` - Dirección del administrador
    /// * `campaign_contract` - Dirección del contrato de campañas
    /// * `usdc_token` - Dirección del token USDC en Stellar
    pub fn initialize(
        env: Env,
        admin: Address,
        campaign_contract: Address,
        usdc_token: Address,
    ) {
        admin.require_auth();
        
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::CampaignContract, &campaign_contract);
        env.storage().instance().set(&DataKey::UsdcToken, &usdc_token);
        env.storage().instance().set(&DataKey::IsPaused, &false);
        
        log!(&env, "Escrow contract initialized");
    }

    /// Deposita USDC al escrow para una campaña
    /// 
    /// # Arguments
    /// * `campaign_id` - ID de la campaña
    /// * `participant` - Dirección del participante
    /// * `amount` - Cantidad de USDC a depositar (en stroops, 1 USDC = 10^7 stroops)
    pub fn deposit(
        env: Env,
        campaign_id: u64,
        participant: Address,
        amount: i128,
    ) -> Result<(), EscrowError> {
        participant.require_auth();
        
        // Verificar que no esté pausado
        let is_paused: bool = env.storage().instance()
            .get(&DataKey::IsPaused)
            .unwrap_or(false);
        if is_paused {
            return Err(EscrowError::ContractPaused);
        }
        
        // Validar monto
        if amount <= 0 {
            return Err(EscrowError::InvalidAmount);
        }
        
        // Verificar que no haya depositado antes
        let deposit_key = DataKey::ParticipantDeposit(campaign_id, participant.clone());
        let already_deposited: i128 = env.storage().persistent()
            .get(&deposit_key)
            .unwrap_or(0);
        if already_deposited > 0 {
            return Err(EscrowError::AlreadyDeposited);
        }
        
        // Transferir USDC del participante al contrato (simulado para demo)
        // En producción: token::Client::new(&env, &usdc_token).transfer(&participant, &env.current_contract_address(), &amount);
        
        // Actualizar balance de la campaña
        let balance_key = DataKey::CampaignBalance(campaign_id);
        let current_balance: i128 = env.storage().persistent()
            .get(&balance_key)
            .unwrap_or(0);
        env.storage().persistent().set(&balance_key, &(current_balance + amount));
        
        // Registrar depósito del participante
        env.storage().persistent().set(&deposit_key, &amount);
        
        // Emitir evento
        emit_deposited(&env, campaign_id, &participant, amount);
        
        log!(&env, "Deposit: {} USDC from {} to campaign {}", amount, participant, campaign_id);
        
        Ok(())
    }

    /// Libera fondos al proveedor ganador (después de votación DAO)
    /// Solo puede ser llamado por el contrato de campañas
    /// 
    /// # Arguments
    /// * `campaign_id` - ID de la campaña
    /// * `provider` - Dirección del proveedor ganador
    pub fn release(
        env: Env,
        campaign_id: u64,
        provider: Address,
    ) -> Result<i128, EscrowError> {
        // Solo el contrato de campañas puede llamar
        let campaign_contract: Address = env.storage().instance()
            .get(&DataKey::CampaignContract)
            .ok_or(EscrowError::NotAuthorized)?;
        campaign_contract.require_auth();
        
        // Verificar que no se haya liberado antes
        let escrow_key = DataKey::EscrowData(campaign_id);
        let mut escrow_data: EscrowData = env.storage().persistent()
            .get(&escrow_key)
            .unwrap_or(EscrowData {
                campaign_id,
                total_deposited: 0,
                is_released: false,
                is_refunded: false,
            });
        
        if escrow_data.is_released {
            return Err(EscrowError::AlreadyReleased);
        }
        
        // Obtener balance total
        let balance_key = DataKey::CampaignBalance(campaign_id);
        let total_amount: i128 = env.storage().persistent()
            .get(&balance_key)
            .unwrap_or(0);
        
        if total_amount <= 0 {
            return Err(EscrowError::NoFundsToRelease);
        }
        
        // Calcular comisiones (en basis points)
        // Platform fee: 1.5% = 150 bp
        // Coordinator fee: 2% = 200 bp
        let platform_fee = total_amount * 150 / 10000;
        let coordinator_fee = total_amount * 200 / 10000;
        let provider_amount = total_amount - platform_fee - coordinator_fee;
        
        // Marcar como liberado
        escrow_data.is_released = true;
        escrow_data.total_deposited = total_amount;
        env.storage().persistent().set(&escrow_key, &escrow_data);
        
        // Transferir fondos al proveedor (simulado para demo)
        // En producción: token::Client::new(&env, &usdc_token).transfer(&env.current_contract_address(), &provider, &provider_amount);
        
        // Emitir evento
        emit_released(&env, campaign_id, &provider, provider_amount);
        
        log!(&env, "Released: {} USDC to provider {} for campaign {}", provider_amount, provider, campaign_id);
        
        Ok(provider_amount)
    }

    /// Reembolsa fondos a un participante
    /// Solo puede ser llamado por el contrato de campañas
    /// 
    /// # Arguments
    /// * `campaign_id` - ID de la campaña
    /// * `participant` - Dirección del participante a reembolsar
    pub fn refund(
        env: Env,
        campaign_id: u64,
        participant: Address,
    ) -> Result<i128, EscrowError> {
        // Solo el contrato de campañas puede llamar
        let campaign_contract: Address = env.storage().instance()
            .get(&DataKey::CampaignContract)
            .ok_or(EscrowError::NotAuthorized)?;
        campaign_contract.require_auth();
        
        // Verificar que no se haya liberado
        let escrow_key = DataKey::EscrowData(campaign_id);
        let escrow_data: EscrowData = env.storage().persistent()
            .get(&escrow_key)
            .unwrap_or(EscrowData {
                campaign_id,
                total_deposited: 0,
                is_released: false,
                is_refunded: false,
            });
        
        if escrow_data.is_released {
            return Err(EscrowError::AlreadyReleased);
        }
        
        // Obtener depósito del participante
        let deposit_key = DataKey::ParticipantDeposit(campaign_id, participant.clone());
        let amount: i128 = env.storage().persistent()
            .get(&deposit_key)
            .unwrap_or(0);
        
        if amount <= 0 {
            return Err(EscrowError::InvalidAmount);
        }
        
        // Limpiar depósito
        env.storage().persistent().remove(&deposit_key);
        
        // Transferir reembolso (simulado para demo)
        // En producción: token::Client::new(&env, &usdc_token).transfer(&env.current_contract_address(), &participant, &amount);
        
        // Emitir evento
        emit_refunded(&env, campaign_id, &participant, amount);
        
        log!(&env, "Refunded: {} USDC to {} for campaign {}", amount, participant, campaign_id);
        
        Ok(amount)
    }

    // ==================== GETTERS ====================

    /// Obtiene el balance total de una campaña
    pub fn get_campaign_balance(env: Env, campaign_id: u64) -> i128 {
        let balance_key = DataKey::CampaignBalance(campaign_id);
        env.storage().persistent().get(&balance_key).unwrap_or(0)
    }

    /// Obtiene el depósito de un participante
    pub fn get_participant_deposit(env: Env, campaign_id: u64, participant: Address) -> i128 {
        let deposit_key = DataKey::ParticipantDeposit(campaign_id, participant);
        env.storage().persistent().get(&deposit_key).unwrap_or(0)
    }

    /// Verifica si una campaña fue liberada
    pub fn is_released(env: Env, campaign_id: u64) -> bool {
        let escrow_key = DataKey::EscrowData(campaign_id);
        let escrow_data: Option<EscrowData> = env.storage().persistent().get(&escrow_key);
        escrow_data.map(|d| d.is_released).unwrap_or(false)
    }

    // ==================== ADMIN ====================

    /// Pausa el contrato (solo admin, emergencia)
    pub fn pause(env: Env) -> Result<(), EscrowError> {
        let admin: Address = env.storage().instance()
            .get(&DataKey::Admin)
            .ok_or(EscrowError::NotAuthorized)?;
        admin.require_auth();
        
        env.storage().instance().set(&DataKey::IsPaused, &true);
        log!(&env, "Contract paused");
        Ok(())
    }

    /// Despausa el contrato
    pub fn unpause(env: Env) -> Result<(), EscrowError> {
        let admin: Address = env.storage().instance()
            .get(&DataKey::Admin)
            .ok_or(EscrowError::NotAuthorized)?;
        admin.require_auth();
        
        env.storage().instance().set(&DataKey::IsPaused, &false);
        log!(&env, "Contract unpaused");
        Ok(())
    }
}

// ==================== TESTS ====================

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::testutils::{Address as _, Events};

    #[test]
    fn test_deposit() {
        let env = Env::default();
        env.mock_all_auths();
        
        let contract_id = env.register_contract(None, EscrowContract);
        let client = EscrowContractClient::new(&env, &contract_id);
        
        let admin = Address::generate(&env);
        let campaign_contract = Address::generate(&env);
        let usdc_token = Address::generate(&env);
        let participant = Address::generate(&env);
        
        client.initialize(&admin, &campaign_contract, &usdc_token);
        
        // Depositar
        let result = client.deposit(&1, &participant, &1000_0000000); // 1000 USDC
        assert!(result.is_ok());
        
        // Verificar balance
        let balance = client.get_campaign_balance(&1);
        assert_eq!(balance, 1000_0000000);
        
        // Verificar depósito del participante
        let deposit = client.get_participant_deposit(&1, &participant);
        assert_eq!(deposit, 1000_0000000);
    }
}
