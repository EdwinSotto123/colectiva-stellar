//! # COLECTIVA - DAO Vote Contract
//! 
//! Contrato de votación DAO para decisiones democráticas en campañas.
//! Network: Stellar (Soroban)
//!
//! ## Funcionalidades:
//! - Crear votaciones (ubicación, proveedor)
//! - Registrar votos con poder proporcional
//! - Finalizar votación y determinar ganador

#![no_std]
use soroban_sdk::{
    contract, contractimpl, contracttype, contracterror,
    Address, Env, Symbol, Vec, symbol_short,
    log,
};

// ==================== TIPOS ====================

#[contracttype]
#[derive(Clone, Debug, PartialEq)]
pub enum VoteType {
    Location,    // Votación de centro de acopio
    Provider,    // Votación de proveedor
}

#[contracttype]
#[derive(Clone)]
pub struct Vote {
    pub campaign_id: u64,
    pub vote_type: VoteType,
    pub start_time: u64,
    pub end_time: u64,
    pub total_votes: u32,
    pub total_voting_power: i128,
    pub is_finalized: bool,
    pub winner_id: u32,
}

#[contracttype]
#[derive(Clone)]
pub struct VoteOption {
    pub option_id: u32,
    pub name: Symbol,
    pub votes_count: u32,
    pub voting_power: i128,
}

#[contracttype]
#[derive(Clone)]
pub struct VoterRecord {
    pub has_voted: bool,
    pub option_id: u32,
    pub voting_power: i128,
    pub timestamp: u64,
}

#[contracttype]
pub enum DataKey {
    Admin,
    CampaignContract,
    Vote(u64, VoteType),                      // (campaign_id, vote_type) => Vote
    VoteOption(u64, VoteType, u32),           // (campaign_id, vote_type, option_id) => VoteOption
    VoterRecord(u64, VoteType, Address),      // (campaign_id, vote_type, voter) => VoterRecord
    VotingPower(u64, Address),                // (campaign_id, participant) => voting_power
    OptionsCount(u64, VoteType),              // (campaign_id, vote_type) => count
}

// ==================== ERRORES ====================

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum VoteError {
    NotAuthorized = 1,
    VoteAlreadyExists = 2,
    VoteNotFound = 3,
    VoteNotStarted = 4,
    VoteEnded = 5,
    VoteAlreadyFinalized = 6,
    AlreadyVoted = 7,
    InvalidVotingPower = 8,
    OptionNotFound = 9,
    VoteNotEnded = 10,
}

// ==================== EVENTOS ====================

fn emit_vote_created(env: &Env, campaign_id: u64, vote_type: &VoteType, end_time: u64) {
    let topics = (symbol_short!("v_created"), campaign_id);
    env.events().publish(topics, (vote_type.clone(), end_time));
}

fn emit_vote_cast(env: &Env, campaign_id: u64, voter: &Address, option_id: u32, power: i128) {
    let topics = (symbol_short!("v_cast"), campaign_id);
    env.events().publish(topics, (voter.clone(), option_id, power));
}

fn emit_vote_finalized(env: &Env, campaign_id: u64, winner_id: u32, total_power: i128) {
    let topics = (symbol_short!("v_final"), campaign_id);
    env.events().publish(topics, (winner_id, total_power));
}

// ==================== CONTRATO ====================

#[contract]
pub struct DAOVoteContract;

#[contractimpl]
impl DAOVoteContract {
    /// Inicializa el contrato DAO
    pub fn initialize(env: Env, admin: Address, campaign_contract: Address) {
        admin.require_auth();
        
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::CampaignContract, &campaign_contract);
        
        log!(&env, "DAO Vote contract initialized");
    }

    /// Crea una nueva votación
    /// 
    /// # Arguments
    /// * `campaign_id` - ID de la campaña
    /// * `vote_type` - Tipo de votación (Location o Provider)
    /// * `options` - Lista de nombres de opciones
    /// * `duration_seconds` - Duración de la votación en segundos (default: 86400 = 24h)
    pub fn create_vote(
        env: Env,
        campaign_id: u64,
        vote_type: VoteType,
        options: Vec<Symbol>,
        duration_seconds: u64,
    ) -> Result<(), VoteError> {
        // Solo el contrato de campañas puede crear votaciones
        let campaign_contract: Address = env.storage().instance()
            .get(&DataKey::CampaignContract)
            .ok_or(VoteError::NotAuthorized)?;
        campaign_contract.require_auth();
        
        // Verificar que no exista ya una votación
        let vote_key = DataKey::Vote(campaign_id, vote_type.clone());
        let existing: Option<Vote> = env.storage().persistent().get(&vote_key);
        if existing.is_some() {
            return Err(VoteError::VoteAlreadyExists);
        }
        
        let current_time = env.ledger().timestamp();
        let end_time = current_time + duration_seconds;
        
        // Crear votación
        let vote = Vote {
            campaign_id,
            vote_type: vote_type.clone(),
            start_time: current_time,
            end_time,
            total_votes: 0,
            total_voting_power: 0,
            is_finalized: false,
            winner_id: 0,
        };
        env.storage().persistent().set(&vote_key, &vote);
        
        // Inicializar opciones
        for (i, name) in options.iter().enumerate() {
            let option = VoteOption {
                option_id: i as u32,
                name: name.clone(),
                votes_count: 0,
                voting_power: 0,
            };
            let option_key = DataKey::VoteOption(campaign_id, vote_type.clone(), i as u32);
            env.storage().persistent().set(&option_key, &option);
        }
        
        // Guardar cantidad de opciones
        let count_key = DataKey::OptionsCount(campaign_id, vote_type.clone());
        env.storage().persistent().set(&count_key, &(options.len() as u32));
        
        emit_vote_created(&env, campaign_id, &vote_type, end_time);
        log!(&env, "Vote created for campaign {} with {} options", campaign_id, options.len());
        
        Ok(())
    }

    /// Registra un voto
    /// 
    /// # Arguments
    /// * `campaign_id` - ID de la campaña
    /// * `vote_type` - Tipo de votación
    /// * `voter` - Dirección del votante
    /// * `option_id` - ID de la opción elegida
    pub fn cast_vote(
        env: Env,
        campaign_id: u64,
        vote_type: VoteType,
        voter: Address,
        option_id: u32,
    ) -> Result<(), VoteError> {
        voter.require_auth();
        
        let current_time = env.ledger().timestamp();
        
        // Obtener votación
        let vote_key = DataKey::Vote(campaign_id, vote_type.clone());
        let mut vote: Vote = env.storage().persistent()
            .get(&vote_key)
            .ok_or(VoteError::VoteNotFound)?;
        
        // Validaciones de tiempo
        if current_time < vote.start_time {
            return Err(VoteError::VoteNotStarted);
        }
        if current_time > vote.end_time {
            return Err(VoteError::VoteEnded);
        }
        if vote.is_finalized {
            return Err(VoteError::VoteAlreadyFinalized);
        }
        
        // Verificar que no haya votado antes
        let voter_key = DataKey::VoterRecord(campaign_id, vote_type.clone(), voter.clone());
        let existing_record: Option<VoterRecord> = env.storage().persistent().get(&voter_key);
        if let Some(record) = existing_record {
            if record.has_voted {
                return Err(VoteError::AlreadyVoted);
            }
        }
        
        // Obtener poder de voto del participante
        let power_key = DataKey::VotingPower(campaign_id, voter.clone());
        let voting_power: i128 = env.storage().persistent()
            .get(&power_key)
            .unwrap_or(1); // Default: 1 voto si no se estableció poder
        
        // Registrar voto
        let voter_record = VoterRecord {
            has_voted: true,
            option_id,
            voting_power,
            timestamp: current_time,
        };
        env.storage().persistent().set(&voter_key, &voter_record);
        
        // Actualizar opción votada
        let option_key = DataKey::VoteOption(campaign_id, vote_type.clone(), option_id);
        let mut option: VoteOption = env.storage().persistent()
            .get(&option_key)
            .ok_or(VoteError::OptionNotFound)?;
        option.votes_count += 1;
        option.voting_power += voting_power;
        env.storage().persistent().set(&option_key, &option);
        
        // Actualizar totales
        vote.total_votes += 1;
        vote.total_voting_power += voting_power;
        env.storage().persistent().set(&vote_key, &vote);
        
        emit_vote_cast(&env, campaign_id, &voter, option_id, voting_power);
        log!(&env, "Vote cast by {} for option {} with power {}", voter, option_id, voting_power);
        
        Ok(())
    }

    /// Finaliza una votación y determina el ganador
    pub fn finalize_vote(
        env: Env,
        campaign_id: u64,
        vote_type: VoteType,
    ) -> Result<u32, VoteError> {
        // Solo el contrato de campañas puede finalizar
        let campaign_contract: Address = env.storage().instance()
            .get(&DataKey::CampaignContract)
            .ok_or(VoteError::NotAuthorized)?;
        campaign_contract.require_auth();
        
        let current_time = env.ledger().timestamp();
        
        // Obtener votación
        let vote_key = DataKey::Vote(campaign_id, vote_type.clone());
        let mut vote: Vote = env.storage().persistent()
            .get(&vote_key)
            .ok_or(VoteError::VoteNotFound)?;
        
        if vote.is_finalized {
            return Err(VoteError::VoteAlreadyFinalized);
        }
        if current_time <= vote.end_time {
            return Err(VoteError::VoteNotEnded);
        }
        
        // Determinar ganador (opción con más voting_power)
        let options_count: u32 = env.storage().persistent()
            .get(&DataKey::OptionsCount(campaign_id, vote_type.clone()))
            .unwrap_or(0);
        
        let mut winner_id: u32 = 0;
        let mut max_power: i128 = 0;
        
        for i in 0..options_count {
            let option_key = DataKey::VoteOption(campaign_id, vote_type.clone(), i);
            if let Some(option) = env.storage().persistent().get::<DataKey, VoteOption>(&option_key) {
                if option.voting_power > max_power {
                    max_power = option.voting_power;
                    winner_id = i;
                }
            }
        }
        
        // Marcar como finalizada
        vote.is_finalized = true;
        vote.winner_id = winner_id;
        env.storage().persistent().set(&vote_key, &vote);
        
        emit_vote_finalized(&env, campaign_id, winner_id, vote.total_voting_power);
        log!(&env, "Vote finalized for campaign {}, winner: {}", campaign_id, winner_id);
        
        Ok(winner_id)
    }

    /// Establece el poder de voto de un participante
    pub fn set_voting_power(
        env: Env,
        campaign_id: u64,
        participant: Address,
        voting_power: i128,
    ) -> Result<(), VoteError> {
        let campaign_contract: Address = env.storage().instance()
            .get(&DataKey::CampaignContract)
            .ok_or(VoteError::NotAuthorized)?;
        campaign_contract.require_auth();
        
        let power_key = DataKey::VotingPower(campaign_id, participant.clone());
        env.storage().persistent().set(&power_key, &voting_power);
        
        log!(&env, "Voting power set: {} for participant in campaign {}", voting_power, campaign_id);
        Ok(())
    }

    // ==================== GETTERS ====================

    /// Obtiene información de una votación
    pub fn get_vote(env: Env, campaign_id: u64, vote_type: VoteType) -> Option<Vote> {
        let vote_key = DataKey::Vote(campaign_id, vote_type);
        env.storage().persistent().get(&vote_key)
    }

    /// Obtiene información de una opción
    pub fn get_option(env: Env, campaign_id: u64, vote_type: VoteType, option_id: u32) -> Option<VoteOption> {
        let option_key = DataKey::VoteOption(campaign_id, vote_type, option_id);
        env.storage().persistent().get(&option_key)
    }

    /// Verifica si un participante ya votó
    pub fn has_voted(env: Env, campaign_id: u64, vote_type: VoteType, voter: Address) -> bool {
        let voter_key = DataKey::VoterRecord(campaign_id, vote_type, voter);
        let record: Option<VoterRecord> = env.storage().persistent().get(&voter_key);
        record.map(|r| r.has_voted).unwrap_or(false)
    }

    /// Obtiene el poder de voto de un participante
    pub fn get_voting_power(env: Env, campaign_id: u64, participant: Address) -> i128 {
        let power_key = DataKey::VotingPower(campaign_id, participant);
        env.storage().persistent().get(&power_key).unwrap_or(1)
    }
}

// ==================== TESTS ====================

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::{testutils::Address as _, vec};

    #[test]
    fn test_create_vote() {
        let env = Env::default();
        env.mock_all_auths();
        
        let contract_id = env.register_contract(None, DAOVoteContract);
        let client = DAOVoteContractClient::new(&env, &contract_id);
        
        let admin = Address::generate(&env);
        let campaign_contract = Address::generate(&env);
        
        client.initialize(&admin, &campaign_contract);
        
        // Crear votación
        let options = vec![
            &env,
            symbol_short!("loc_a"),
            symbol_short!("loc_b"),
            symbol_short!("loc_c"),
        ];
        
        let result = client.create_vote(&1, &VoteType::Location, &options, &86400);
        assert!(result.is_ok());
        
        // Verificar votación creada
        let vote = client.get_vote(&1, &VoteType::Location);
        assert!(vote.is_some());
        assert_eq!(vote.unwrap().campaign_id, 1);
    }
}
