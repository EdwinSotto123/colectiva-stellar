//! # COLECTIVA - Campaign Contract
//! 
//! Contrato principal que orquesta todo el flujo de una campaña de compra colectiva.
//! Network: Stellar (Soroban)
//!
//! ## Flujo de Campaña:
//! 1. ACTIVE - Campaña creada, aceptando participantes
//! 2. FUNDING - Mínimo alcanzado, aún abierta
//! 3. AI_NEGOTIATING - IA negociando con proveedores
//! 4. VOTING_LOCATION - Votando centro de acopio
//! 5. VOTING_PROVIDER - Votando proveedor
//! 6. IN_DELIVERY - Proveedor entregando
//! 7. READY_PICKUP - Listo para retiro
//! 8. COMPLETED - Completada

#![no_std]
use soroban_sdk::{
    contract, contractimpl, contracttype, contracterror,
    Address, Env, Symbol, Vec, symbol_short, String,
    log,
};

// ==================== TIPOS ====================

#[contracttype]
#[derive(Clone, Debug, PartialEq)]
pub enum CampaignStatus {
    Draft,
    Active,
    Funding,
    AINegotiating,
    VotingLocation,
    VotingProvider,
    ProviderSelected,
    InDelivery,
    ReadyPickup,
    Completed,
    Cancelled,
    Refunded,
}

#[contracttype]
#[derive(Clone)]
pub struct Campaign {
    pub id: u64,
    pub creator: Address,
    pub product_name: Symbol,
    pub category: Symbol,
    pub target_price: i128,      // Precio objetivo por unidad (en stroops)
    pub price_retail: i128,       // Precio retail para comparar ahorro
    pub min_participants: u32,
    pub max_participants: u32,
    pub current_participants: u32,
    pub total_quantity: i128,
    pub deadline: u64,
    pub status: CampaignStatus,
    pub total_escrowed: i128,
    pub created_at: u64,
    pub updated_at: u64,
}

#[contracttype]
#[derive(Clone)]
pub struct Participant {
    pub user_address: Address,
    pub quantity: i128,
    pub amount_paid: i128,
    pub joined_at: u64,
    pub has_voted_location: bool,
    pub has_voted_provider: bool,
    pub has_picked_up: bool,
}

#[contracttype]
pub enum DataKey {
    Admin,
    EscrowContract,
    DAOContract,
    PlatformFeeBp,
    CampaignCounter,
    Campaign(u64),
    Participant(u64, Address),
    ParticipantCount(u64),
}

// ==================== ERRORES ====================

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum CampaignError {
    NotAuthorized = 1,
    InvalidPrice = 2,
    InvalidParticipants = 3,
    InvalidDeadline = 4,
    InvalidQuantity = 5,
    CampaignNotFound = 6,
    CampaignNotActive = 7,
    CampaignExpired = 8,
    CampaignFull = 9,
    AlreadyParticipating = 10,
    CannotCancel = 11,
    InvalidStatus = 12,
}

// ==================== EVENTOS ====================

fn emit_campaign_created(env: &Env, campaign_id: u64, creator: &Address, product: Symbol) {
    let topics = (symbol_short!("c_create"), campaign_id);
    env.events().publish(topics, (creator.clone(), product));
}

fn emit_participant_joined(env: &Env, campaign_id: u64, participant: &Address, quantity: i128) {
    let topics = (symbol_short!("c_join"), campaign_id);
    env.events().publish(topics, (participant.clone(), quantity));
}

fn emit_status_changed(env: &Env, campaign_id: u64, new_status: &CampaignStatus) {
    let topics = (symbol_short!("c_status"), campaign_id);
    env.events().publish(topics, new_status.clone());
}

fn emit_goal_reached(env: &Env, campaign_id: u64, total_participants: u32, total_escrowed: i128) {
    let topics = (symbol_short!("c_goal"), campaign_id);
    env.events().publish(topics, (total_participants, total_escrowed));
}

// ==================== CONTRATO ====================

#[contract]
pub struct CampaignContract;

#[contractimpl]
impl CampaignContract {
    /// Inicializa el contrato de campañas
    pub fn initialize(
        env: Env,
        admin: Address,
        escrow_contract: Address,
        dao_contract: Address,
    ) {
        admin.require_auth();
        
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::EscrowContract, &escrow_contract);
        env.storage().instance().set(&DataKey::DAOContract, &dao_contract);
        env.storage().instance().set(&DataKey::PlatformFeeBp, &150_u32); // 1.5%
        env.storage().instance().set(&DataKey::CampaignCounter, &0_u64);
        
        log!(&env, "Campaign contract initialized");
    }

    /// Crea una nueva campaña de compra colectiva
    /// 
    /// # Arguments
    /// * `creator` - Dirección del creador
    /// * `product_name` - Nombre del producto
    /// * `category` - Categoría (alimentos, limpieza, etc)
    /// * `target_price` - Precio objetivo por unidad en USDC (stroops)
    /// * `price_retail` - Precio retail para calcular ahorro
    /// * `min_participants` - Mínimo de participantes requeridos
    /// * `max_participants` - Máximo de participantes permitidos
    /// * `deadline_days` - Días hasta el deadline
    /// * `initial_quantity` - Cantidad inicial que compra el creador
    pub fn create_campaign(
        env: Env,
        creator: Address,
        product_name: Symbol,
        category: Symbol,
        target_price: i128,
        price_retail: i128,
        min_participants: u32,
        max_participants: u32,
        deadline_days: u32,
        initial_quantity: i128,
    ) -> Result<u64, CampaignError> {
        creator.require_auth();
        
        // Validaciones
        if target_price <= 0 {
            return Err(CampaignError::InvalidPrice);
        }
        if price_retail <= target_price {
            return Err(CampaignError::InvalidPrice);
        }
        if min_participants == 0 || min_participants > max_participants {
            return Err(CampaignError::InvalidParticipants);
        }
        if deadline_days == 0 {
            return Err(CampaignError::InvalidDeadline);
        }
        if initial_quantity <= 0 {
            return Err(CampaignError::InvalidQuantity);
        }
        
        // Generar ID
        let campaign_id: u64 = env.storage().instance()
            .get(&DataKey::CampaignCounter)
            .unwrap_or(0) + 1;
        env.storage().instance().set(&DataKey::CampaignCounter, &campaign_id);
        
        let current_time = env.ledger().timestamp();
        let deadline = current_time + (deadline_days as u64 * 86400); // 86400 seg = 1 día
        let initial_amount = target_price * initial_quantity;
        
        // Crear campaña
        let campaign = Campaign {
            id: campaign_id,
            creator: creator.clone(),
            product_name: product_name.clone(),
            category,
            target_price,
            price_retail,
            min_participants,
            max_participants,
            current_participants: 1,
            total_quantity: initial_quantity,
            deadline,
            status: CampaignStatus::Active,
            total_escrowed: initial_amount,
            created_at: current_time,
            updated_at: current_time,
        };
        
        env.storage().persistent().set(&DataKey::Campaign(campaign_id), &campaign);
        
        // Registrar al creador como primer participante
        let creator_participant = Participant {
            user_address: creator.clone(),
            quantity: initial_quantity,
            amount_paid: initial_amount,
            joined_at: current_time,
            has_voted_location: false,
            has_voted_provider: false,
            has_picked_up: false,
        };
        
        env.storage().persistent().set(
            &DataKey::Participant(campaign_id, creator.clone()),
            &creator_participant
        );
        env.storage().persistent().set(&DataKey::ParticipantCount(campaign_id), &1_u32);
        
        emit_campaign_created(&env, campaign_id, &creator, product_name);
        log!(&env, "Campaign {} created by {}", campaign_id, creator);
        
        Ok(campaign_id)
    }

    /// Unirse a una campaña existente
    pub fn join_campaign(
        env: Env,
        campaign_id: u64,
        participant: Address,
        quantity: i128,
    ) -> Result<(), CampaignError> {
        participant.require_auth();
        
        let current_time = env.ledger().timestamp();
        
        // Obtener campaña
        let campaign_key = DataKey::Campaign(campaign_id);
        let mut campaign: Campaign = env.storage().persistent()
            .get(&campaign_key)
            .ok_or(CampaignError::CampaignNotFound)?;
        
        // Validaciones
        if campaign.status != CampaignStatus::Active && campaign.status != CampaignStatus::Funding {
            return Err(CampaignError::CampaignNotActive);
        }
        if current_time >= campaign.deadline {
            return Err(CampaignError::CampaignExpired);
        }
        if campaign.current_participants >= campaign.max_participants {
            return Err(CampaignError::CampaignFull);
        }
        
        // Verificar que no esté ya participando
        let participant_key = DataKey::Participant(campaign_id, participant.clone());
        let existing: Option<Participant> = env.storage().persistent().get(&participant_key);
        if existing.is_some() {
            return Err(CampaignError::AlreadyParticipating);
        }
        
        let amount_to_pay = campaign.target_price * quantity;
        
        // Registrar participante
        let new_participant = Participant {
            user_address: participant.clone(),
            quantity,
            amount_paid: amount_to_pay,
            joined_at: current_time,
            has_voted_location: false,
            has_voted_provider: false,
            has_picked_up: false,
        };
        env.storage().persistent().set(&participant_key, &new_participant);
        
        // Actualizar campaña
        campaign.current_participants += 1;
        campaign.total_quantity += quantity;
        campaign.total_escrowed += amount_to_pay;
        campaign.updated_at = current_time;
        
        // Verificar si se alcanzó el objetivo
        if campaign.current_participants >= campaign.min_participants {
            if campaign.current_participants >= campaign.max_participants {
                // Máximo alcanzado - iniciar negociación IA
                campaign.status = CampaignStatus::AINegotiating;
                emit_goal_reached(&env, campaign_id, campaign.current_participants, campaign.total_escrowed);
            } else {
                // Mínimo alcanzado pero aún puede crecer
                if campaign.status == CampaignStatus::Active {
                    campaign.status = CampaignStatus::Funding;
                }
            }
        }
        
        env.storage().persistent().set(&campaign_key, &campaign);
        
        emit_participant_joined(&env, campaign_id, &participant, quantity);
        log!(&env, "Participant {} joined campaign {} with {} units", participant, campaign_id, quantity);
        
        Ok(())
    }

    /// Actualiza el estado de una campaña
    pub fn update_status(
        env: Env,
        campaign_id: u64,
        new_status: CampaignStatus,
    ) -> Result<(), CampaignError> {
        // Solo admin o el sistema puede actualizar estado
        let admin: Address = env.storage().instance()
            .get(&DataKey::Admin)
            .ok_or(CampaignError::NotAuthorized)?;
        admin.require_auth();
        
        let campaign_key = DataKey::Campaign(campaign_id);
        let mut campaign: Campaign = env.storage().persistent()
            .get(&campaign_key)
            .ok_or(CampaignError::CampaignNotFound)?;
        
        campaign.status = new_status.clone();
        campaign.updated_at = env.ledger().timestamp();
        
        env.storage().persistent().set(&campaign_key, &campaign);
        
        emit_status_changed(&env, campaign_id, &new_status);
        log!(&env, "Campaign {} status updated to {:?}", campaign_id, new_status);
        
        Ok(())
    }

    /// Cancela una campaña y marca para reembolso
    pub fn cancel_campaign(
        env: Env,
        campaign_id: u64,
        caller: Address,
    ) -> Result<(), CampaignError> {
        caller.require_auth();
        
        let current_time = env.ledger().timestamp();
        let campaign_key = DataKey::Campaign(campaign_id);
        let mut campaign: Campaign = env.storage().persistent()
            .get(&campaign_key)
            .ok_or(CampaignError::CampaignNotFound)?;
        
        // Solo el creador o admin pueden cancelar
        let admin: Address = env.storage().instance()
            .get(&DataKey::Admin)
            .ok_or(CampaignError::NotAuthorized)?;
        
        if caller != campaign.creator && caller != admin {
            return Err(CampaignError::NotAuthorized);
        }
        
        // Solo se puede cancelar si no llegó al mínimo antes del deadline
        if campaign.current_participants >= campaign.min_participants && current_time <= campaign.deadline {
            return Err(CampaignError::CannotCancel);
        }
        
        campaign.status = CampaignStatus::Cancelled;
        campaign.updated_at = current_time;
        
        env.storage().persistent().set(&campaign_key, &campaign);
        
        emit_status_changed(&env, campaign_id, &CampaignStatus::Cancelled);
        log!(&env, "Campaign {} cancelled", campaign_id);
        
        Ok(())
    }

    /// Completa una campaña
    pub fn complete_campaign(env: Env, campaign_id: u64) -> Result<(), CampaignError> {
        let admin: Address = env.storage().instance()
            .get(&DataKey::Admin)
            .ok_or(CampaignError::NotAuthorized)?;
        admin.require_auth();
        
        let campaign_key = DataKey::Campaign(campaign_id);
        let mut campaign: Campaign = env.storage().persistent()
            .get(&campaign_key)
            .ok_or(CampaignError::CampaignNotFound)?;
        
        if campaign.status != CampaignStatus::ReadyPickup {
            return Err(CampaignError::InvalidStatus);
        }
        
        campaign.status = CampaignStatus::Completed;
        campaign.updated_at = env.ledger().timestamp();
        
        env.storage().persistent().set(&campaign_key, &campaign);
        
        emit_status_changed(&env, campaign_id, &CampaignStatus::Completed);
        log!(&env, "Campaign {} completed", campaign_id);
        
        Ok(())
    }

    // ==================== GETTERS ====================

    /// Obtiene información de una campaña
    pub fn get_campaign(env: Env, campaign_id: u64) -> Option<Campaign> {
        env.storage().persistent().get(&DataKey::Campaign(campaign_id))
    }

    /// Obtiene información de un participante
    pub fn get_participant(env: Env, campaign_id: u64, participant: Address) -> Option<Participant> {
        env.storage().persistent().get(&DataKey::Participant(campaign_id, participant))
    }

    /// Obtiene el número total de campañas
    pub fn get_campaign_count(env: Env) -> u64 {
        env.storage().instance().get(&DataKey::CampaignCounter).unwrap_or(0)
    }

    /// Calcula el ahorro potencial de una campaña
    pub fn calculate_savings(env: Env, campaign_id: u64) -> i128 {
        if let Some(campaign) = env.storage().persistent().get::<DataKey, Campaign>(&DataKey::Campaign(campaign_id)) {
            let savings_per_unit = campaign.price_retail - campaign.target_price;
            savings_per_unit * campaign.total_quantity
        } else {
            0
        }
    }
}

// ==================== TESTS ====================

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::testutils::Address as _;

    #[test]
    fn test_create_campaign() {
        let env = Env::default();
        env.mock_all_auths();
        
        let contract_id = env.register_contract(None, CampaignContract);
        let client = CampaignContractClient::new(&env, &contract_id);
        
        let admin = Address::generate(&env);
        let escrow = Address::generate(&env);
        let dao = Address::generate(&env);
        let creator = Address::generate(&env);
        
        client.initialize(&admin, &escrow, &dao);
        
        // Crear campaña
        let result = client.create_campaign(
            &creator,
            &symbol_short!("arroz50"),
            &symbol_short!("alimento"),
            &83_0000000,      // 83 USDC target price
            &100_0000000,     // 100 USDC retail price
            &30,              // min participants
            &50,              // max participants
            &7,               // 7 días deadline
            &5,               // 5 unidades iniciales
        );
        
        assert!(result.is_ok());
        let campaign_id = result.unwrap();
        assert_eq!(campaign_id, 1);
        
        // Verificar campaña
        let campaign = client.get_campaign(&campaign_id);
        assert!(campaign.is_some());
        let c = campaign.unwrap();
        assert_eq!(c.current_participants, 1);
        assert_eq!(c.total_quantity, 5);
    }
    
    #[test]
    fn test_join_campaign() {
        let env = Env::default();
        env.mock_all_auths();
        
        let contract_id = env.register_contract(None, CampaignContract);
        let client = CampaignContractClient::new(&env, &contract_id);
        
        let admin = Address::generate(&env);
        let escrow = Address::generate(&env);
        let dao = Address::generate(&env);
        let creator = Address::generate(&env);
        let joiner = Address::generate(&env);
        
        client.initialize(&admin, &escrow, &dao);
        
        // Crear campaña
        let campaign_id = client.create_campaign(
            &creator,
            &symbol_short!("arroz50"),
            &symbol_short!("alimento"),
            &83_0000000,
            &100_0000000,
            &2,  // min 2 participantes
            &50,
            &7,
            &5,
        ).unwrap();
        
        // Unirse a campaña
        let result = client.join_campaign(&campaign_id, &joiner, &3);
        assert!(result.is_ok());
        
        // Verificar
        let campaign = client.get_campaign(&campaign_id).unwrap();
        assert_eq!(campaign.current_participants, 2);
        assert_eq!(campaign.total_quantity, 8); // 5 + 3
        assert_eq!(campaign.status, CampaignStatus::Funding); // Min alcanzado
    }
}
