/**
 * useStellarWallet Hook
 * 
 * Hook de React para gestionar la conexión con Stellar via Freighter.
 * Proporciona estado reactivo y funciones para interactuar con la wallet.
 * 
 * Uso:
 * ```tsx
 * const { 
 *   isConnected, 
 *   address, 
 *   connect, 
 *   disconnect,
 *   balance 
 * } = useStellarWallet();
 * ```
 */

import { useState, useEffect, useCallback } from 'react';
import {
    connectFreighterWallet,
    disconnectFreighterWallet,
    getConnectedWallet,
    getWalletBalance,
    formatStellarAddress,
    isFreighterInstalled,
    isCorrectNetwork,
    openFreighterInstallPage,
    NETWORK_INFO,
    type FreighterWalletInfo,
} from '@/lib/stellar';
import { toast } from 'sonner';

interface WalletState {
    isConnected: boolean;
    isConnecting: boolean;
    address: string | null;
    formattedAddress: string;
    network: string;
    isFreighterInstalled: boolean;
    balance: {
        xlm: number;
        usdc: number;
    } | null;
    error: string | null;
}

interface UseStellarWalletReturn extends WalletState {
    connect: () => Promise<void>;
    disconnect: () => void;
    refreshBalance: () => Promise<void>;
    openFreighterDownload: () => void;
    networkInfo: typeof NETWORK_INFO;
}

export function useStellarWallet(): UseStellarWalletReturn {
    const [state, setState] = useState<WalletState>({
        isConnected: false,
        isConnecting: false,
        address: null,
        formattedAddress: '',
        network: NETWORK_INFO.network,
        isFreighterInstalled: false,
        balance: null,
        error: null,
    });

    // Inicializar estado desde localStorage
    useEffect(() => {
        const initWallet = async () => {
            const walletInfo = getConnectedWallet();
            const freighterInstalled = isFreighterInstalled();

            if (walletInfo.connected && walletInfo.address) {
                // Verificar que la red sea correcta
                const networkOk = await isCorrectNetwork();
                if (!networkOk) {
                    toast.warning('Red incorrecta', {
                        description: `Por favor, cambia a ${NETWORK_INFO.name} en Freighter`,
                    });
                }

                setState(prev => ({
                    ...prev,
                    isConnected: true,
                    address: walletInfo.address,
                    formattedAddress: formatStellarAddress(walletInfo.address),
                    network: walletInfo.network,
                    isFreighterInstalled: freighterInstalled,
                }));

                // Cargar balance
                if (walletInfo.address) {
                    const balance = await getWalletBalance(walletInfo.address);
                    setState(prev => ({ ...prev, balance }));
                }
            } else {
                setState(prev => ({
                    ...prev,
                    isFreighterInstalled: freighterInstalled,
                }));
            }
        };

        initWallet();
    }, []);

    // Conectar wallet
    const connect = useCallback(async () => {
        setState(prev => ({ ...prev, isConnecting: true, error: null }));

        try {
            const walletInfo = await connectFreighterWallet();

            setState(prev => ({
                ...prev,
                isConnected: walletInfo.connected,
                isConnecting: false,
                address: walletInfo.address,
                formattedAddress: formatStellarAddress(walletInfo.address),
                network: walletInfo.network,
                isFreighterInstalled: walletInfo.isFreighterInstalled,
            }));

            if (walletInfo.address) {
                const balance = await getWalletBalance(walletInfo.address);
                setState(prev => ({ ...prev, balance }));
            }

            toast.success('Wallet conectada', {
                description: walletInfo.isFreighterInstalled
                    ? 'Conectado con Freighter'
                    : 'Modo demo activado',
            });
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Error conectando wallet';
            setState(prev => ({
                ...prev,
                isConnecting: false,
                error: errorMessage,
            }));

            toast.error('Error de conexión', {
                description: errorMessage,
            });
        }
    }, []);

    // Desconectar wallet
    const disconnect = useCallback(() => {
        disconnectFreighterWallet();
        setState({
            isConnected: false,
            isConnecting: false,
            address: null,
            formattedAddress: '',
            network: NETWORK_INFO.network,
            isFreighterInstalled: isFreighterInstalled(),
            balance: null,
            error: null,
        });

        toast.info('Wallet desconectada');
    }, []);

    // Refrescar balance
    const refreshBalance = useCallback(async () => {
        if (!state.address) return;

        try {
            const balance = await getWalletBalance(state.address);
            setState(prev => ({ ...prev, balance }));
        } catch (error) {
            console.error('Error refreshing balance:', error);
        }
    }, [state.address]);

    // Abrir página de descarga de Freighter
    const openFreighterDownload = useCallback(() => {
        openFreighterInstallPage();
    }, []);

    return {
        ...state,
        connect,
        disconnect,
        refreshBalance,
        openFreighterDownload,
        networkInfo: NETWORK_INFO,
    };
}

export default useStellarWallet;
