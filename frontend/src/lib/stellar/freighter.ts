/**
 * Freighter Wallet Integration
 * Servicio para conectar con Freighter (wallet oficial de Stellar)
 * 
 * Documentación: https://docs.freighter.app/
 */

import { stellarConfig, logDebug, NETWORK_INFO } from './config';

// ===== Tipos =====
export interface FreighterWalletInfo {
    connected: boolean;
    address: string | null;
    network: string;
    isFreighterInstalled: boolean;
}

export interface SignedTransaction {
    signedXDR: string;
    networkPassphrase: string;
}

// ===== Verificar instalación de Freighter =====
export const isFreighterInstalled = (): boolean => {
    // @ts-ignore - Freighter se inyecta en window
    return typeof window !== 'undefined' && window.freighterApi !== undefined;
};

// ===== Obtener API de Freighter =====
const getFreighterApi = () => {
    if (!isFreighterInstalled()) {
        throw new Error('Freighter wallet no está instalada. Por favor, instálala desde https://freighter.app');
    }
    // @ts-ignore
    return window.freighterApi;
};

// ===== Conectar wallet =====
export const connectFreighterWallet = async (): Promise<FreighterWalletInfo> => {
    logDebug('Intentando conectar Freighter wallet...');

    if (!isFreighterInstalled()) {
        logDebug('Freighter no instalada, usando modo simulado');
        // Modo simulado para demo/hackathon
        return simulateWalletConnection();
    }

    try {
        const freighterApi = getFreighterApi();

        // Solicitar permiso para conectar
        const isAllowed = await freighterApi.isAllowed();
        if (!isAllowed) {
            await freighterApi.setAllowed();
        }

        // Obtener clave pública del usuario
        const publicKey = await freighterApi.getPublicKey();
        const network = await freighterApi.getNetwork();

        // Guardar en localStorage para persistencia
        localStorage.setItem('stellar_wallet_address', publicKey);
        localStorage.setItem('stellar_wallet_connected', 'true');
        localStorage.setItem('stellar_wallet_network', network);

        logDebug('Wallet conectada:', { publicKey, network });

        return {
            connected: true,
            address: publicKey,
            network,
            isFreighterInstalled: true,
        };
    } catch (error) {
        logDebug('Error conectando Freighter:', error);
        throw error;
    }
};

// ===== Simulación para demo =====
const simulateWalletConnection = async (): Promise<FreighterWalletInfo> => {
    await delay(1000);

    const mockAddress = generateMockStellarAddress();

    localStorage.setItem('stellar_wallet_address', mockAddress);
    localStorage.setItem('stellar_wallet_connected', 'true');
    localStorage.setItem('stellar_wallet_network', stellarConfig.network);
    localStorage.setItem('stellar_wallet_simulated', 'true');

    logDebug('Wallet simulada conectada:', mockAddress);

    return {
        connected: true,
        address: mockAddress,
        network: stellarConfig.network,
        isFreighterInstalled: false,
    };
};

// ===== Desconectar wallet =====
export const disconnectFreighterWallet = (): void => {
    localStorage.removeItem('stellar_wallet_address');
    localStorage.removeItem('stellar_wallet_connected');
    localStorage.removeItem('stellar_wallet_network');
    localStorage.removeItem('stellar_wallet_simulated');

    logDebug('Wallet desconectada');
};

// ===== Obtener estado actual =====
export const getConnectedWallet = (): FreighterWalletInfo => {
    const address = localStorage.getItem('stellar_wallet_address');
    const connected = localStorage.getItem('stellar_wallet_connected') === 'true';
    const network = localStorage.getItem('stellar_wallet_network') || stellarConfig.network;
    const isSimulated = localStorage.getItem('stellar_wallet_simulated') === 'true';

    return {
        connected,
        address,
        network,
        isFreighterInstalled: !isSimulated && isFreighterInstalled(),
    };
};

// ===== Firmar transacción =====
export const signTransaction = async (xdr: string): Promise<SignedTransaction> => {
    logDebug('Firmando transacción...');

    if (!isFreighterInstalled()) {
        // Modo simulado
        await delay(2000);
        logDebug('Transacción firmada (simulado)');
        return {
            signedXDR: xdr + '_SIGNED_' + Date.now(),
            networkPassphrase: stellarConfig.networkPassphrase,
        };
    }

    try {
        const freighterApi = getFreighterApi();
        const signedXDR = await freighterApi.signTransaction(xdr, {
            network: stellarConfig.network,
            networkPassphrase: stellarConfig.networkPassphrase,
        });

        logDebug('Transacción firmada exitosamente');

        return {
            signedXDR,
            networkPassphrase: stellarConfig.networkPassphrase,
        };
    } catch (error) {
        logDebug('Error firmando transacción:', error);
        throw error;
    }
};

// ===== Obtener balance (usando Horizon API simulado) =====
export const getWalletBalance = async (address: string): Promise<{
    xlm: number;
    usdc: number;
}> => {
    logDebug('Obteniendo balance para:', address);

    // Simulado para demo
    await delay(500);

    return {
        xlm: Math.random() * 1000 + 50,
        usdc: Math.floor(Math.random() * 5000) + 1000,
    };
};

// ===== Helpers =====
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const generateMockStellarAddress = (): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    let result = 'G'; // Las direcciones públicas Stellar empiezan con G
    for (let i = 0; i < 55; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};

// ===== Formatear dirección para mostrar =====
export const formatStellarAddress = (address: string | null): string => {
    if (!address) return '';
    if (address.length < 12) return address;
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

// ===== Verificar si la red conectada coincide =====
export const isCorrectNetwork = async (): Promise<boolean> => {
    if (!isFreighterInstalled()) return true; // Simulado siempre es correcto

    try {
        const freighterApi = getFreighterApi();
        const connectedNetwork = await freighterApi.getNetwork();
        return connectedNetwork === stellarConfig.network;
    } catch {
        return false;
    }
};

// ===== Abrir Freighter para instalación =====
export const openFreighterInstallPage = (): void => {
    window.open('https://www.freighter.app/', '_blank');
};

// Export network info for UI
export { NETWORK_INFO };
