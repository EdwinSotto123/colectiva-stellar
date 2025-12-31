/**
 * Stellar Module - Index
 * 
 * Exporta todos los servicios de Stellar para uso en la aplicación.
 * 
 * Uso:
 * ```typescript
 * import { 
 *   connectFreighterWallet, 
 *   depositToEscrow, 
 *   castVote,
 *   NETWORK_INFO 
 * } from '@/lib/stellar';
 * ```
 */

// Configuración
export {
    stellarConfig,
    contractConfig,
    usdcConfig,
    explorerUrls,
    isDebugMode,
    logDebug,
    NETWORK_INFO,
    type StellarConfig,
    type ContractConfig,
    type UsdcConfig,
} from './config';

// Freighter Wallet
export {
    isFreighterInstalled,
    connectFreighterWallet,
    disconnectFreighterWallet,
    getConnectedWallet,
    signTransaction,
    getWalletBalance,
    formatStellarAddress,
    isCorrectNetwork,
    openFreighterInstallPage,
    type FreighterWalletInfo,
    type SignedTransaction,
} from './freighter';

// Contratos Soroban
export {
    verifyContractConfig,
    depositToEscrow,
    getEscrowBalance,
    getParticipantDeposit,
    castVote,
    getVoteInfo,
    hasVoted,
    createCampaign,
    joinCampaign,
    getCampaignInfo,
    getTransactionExplorerUrl,
    getContractExplorerUrl,
    getAccountExplorerUrl,
    getContractIds,
    type TransactionResult,
    type CampaignData,
    type VoteData,
} from './contracts';
