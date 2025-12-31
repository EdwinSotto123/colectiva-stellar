/**
 * Stellar Network Configuration
 * Configuración de red y constantes para Stellar/Soroban
 */

// ===== Tipos de configuración =====
export interface StellarConfig {
    network: 'testnet' | 'mainnet';
    horizonUrl: string;
    sorobanRpcUrl: string;
    networkPassphrase: string;
}

export interface ContractConfig {
    escrowContractId: string;
    daoContractId: string;
    campaignContractId: string;
}

export interface UsdcConfig {
    assetCode: string;
    issuer: string;
}

// ===== Configuración desde variables de entorno =====
export const stellarConfig: StellarConfig = {
    network: (import.meta.env.VITE_STELLAR_NETWORK || 'testnet') as 'testnet' | 'mainnet',
    horizonUrl: import.meta.env.VITE_HORIZON_URL || 'https://horizon-testnet.stellar.org',
    sorobanRpcUrl: import.meta.env.VITE_SOROBAN_RPC_URL || 'https://soroban-testnet.stellar.org',
    networkPassphrase: import.meta.env.VITE_STELLAR_NETWORK === 'mainnet'
        ? 'Public Global Stellar Network ; September 2015'
        : 'Test SDF Network ; September 2015',
};

export const contractConfig: ContractConfig = {
    escrowContractId: import.meta.env.VITE_ESCROW_CONTRACT_ID || '',
    daoContractId: import.meta.env.VITE_DAO_CONTRACT_ID || '',
    campaignContractId: import.meta.env.VITE_CAMPAIGN_CONTRACT_ID || '',
};

export const usdcConfig: UsdcConfig = {
    assetCode: import.meta.env.VITE_USDC_ASSET_CODE || 'USDC',
    issuer: import.meta.env.VITE_USDC_ASSET_ISSUER || '',
};

// ===== URLs de exploradores =====
export const explorerUrls = {
    stellarExpert: import.meta.env.VITE_STELLAR_EXPERT_URL || 'https://stellar.expert/explorer/testnet',
    stellarscan: import.meta.env.VITE_STELLARSCAN_URL || 'https://stellarscan.io',
};

// ===== Debug mode =====
export const isDebugMode = import.meta.env.VITE_DEBUG_BLOCKCHAIN === 'true';

// ===== Helper para logging =====
export const logDebug = (message: string, data?: any) => {
    if (isDebugMode) {
        console.log(`[Stellar] ${message}`, data || '');
    }
};

// ===== Información de red para UI =====
export const NETWORK_INFO = {
    name: stellarConfig.network === 'mainnet' ? 'Stellar Mainnet' : 'Stellar Testnet',
    network: stellarConfig.network,
    horizonUrl: stellarConfig.horizonUrl,
    sorobanRpcUrl: stellarConfig.sorobanRpcUrl,
    explorerUrl: explorerUrls.stellarExpert,
};
