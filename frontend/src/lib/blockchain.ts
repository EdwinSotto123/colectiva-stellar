/**
 * Blockchain Module
 * 
 * Este archivo actúa como wrapper que integra los servicios de Stellar.
 * Mantiene compatibilidad con el código existente mientras usa la nueva estructura.
 */

// Re-export de servicios Stellar
export {
  // Wallet
  connectFreighterWallet as connectWallet,
  disconnectFreighterWallet as disconnectWallet,
  getConnectedWallet,
  signTransaction,
  formatStellarAddress as formatAddress,
  isFreighterInstalled,
  getWalletBalance,

  // Contratos
  depositToEscrow,
  castVote,
  createCampaign,
  joinCampaign,
  getEscrowBalance,
  getCampaignInfo,
  getVoteInfo,
  hasVoted,

  // Explorer URLs
  getTransactionExplorerUrl,
  getContractExplorerUrl,
  getAccountExplorerUrl,

  // Config
  NETWORK_INFO,
  stellarConfig,
  contractConfig,
  getContractIds,

  // Types
  type FreighterWalletInfo,
  type TransactionResult,
  type CampaignData,
  type VoteData,
} from './stellar';

// ===== Funciones legacy para compatibilidad =====

/**
 * Esperar confirmación de transacción
 */
export const waitForTransaction = async (txHash: string): Promise<{
  status: 'success' | 'failed';
  blockNumber: number;
}> => {
  // Simular espera de confirmación
  await new Promise(resolve => setTimeout(resolve, 3000));
  return {
    status: 'success',
    blockNumber: Math.floor(Math.random() * 1000000) + 50000000,
  };
};

/**
 * Obtener URL del explorador (compatibilidad)
 */
export const getExplorerUrl = (
  type: 'tx' | 'address' | 'block' | 'contract',
  value: string
): string => {
  const baseUrl = 'https://stellar.expert/explorer/testnet';
  switch (type) {
    case 'tx':
      return `${baseUrl}/tx/${value}`;
    case 'address':
      return `${baseUrl}/account/${value}`;
    case 'contract':
      return `${baseUrl}/contract/${value}`;
    case 'block':
      return `${baseUrl}/ledger/${value}`;
    default:
      return baseUrl;
  }
};

/**
 * Verificar salud del backend
 */
export const checkBackendHealth = async (): Promise<boolean> => {
  try {
    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';
    const response = await fetch(`${backendUrl}/health`);
    return response.ok;
  } catch {
    return false;
  }
};
