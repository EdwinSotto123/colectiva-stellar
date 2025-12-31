// Hook para gestión de wallet
import { useState, useEffect } from 'react';
import { connectWallet, disconnectWallet, getConnectedWallet } from '@/lib/blockchain';
import { api } from '@/lib/api';
import { toast } from 'sonner';

export const useWallet = () => {
  const [connected, setConnected] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [balance, setBalance] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Verificar conexión al cargar
  useEffect(() => {
    const wallet = getConnectedWallet();
    if (wallet.connected && wallet.address) {
      setConnected(true);
      setAddress(wallet.address);
      loadUserData(wallet.address);
    }
  }, []);

  const loadUserData = async (walletAddress: string) => {
    try {
      // Intentar obtener usuario por wallet address
      const userResponse = await api.getUser('user-maria-001'); // Por ahora usamos el usuario de ejemplo
      setUser(userResponse.data);
      
      // Obtener balance
      const balanceResponse = await api.getBalance(userResponse.data.id);
      setBalance(balanceResponse.data);
    } catch (err) {
      console.error('Error loading user data:', err);
    }
  };

  const connect = async () => {
    try {
      setLoading(true);
      toast.loading('Conectando wallet...', { id: 'wallet-connect' });
      
      const wallet = await connectWallet();
      
      setConnected(wallet.connected);
      setAddress(wallet.address);
      
      // Crear o conectar usuario en el backend
      const userData = {
        walletAddress: wallet.address,
        name: 'Usuario Colectiva',
        email: 'usuario@colectiva.pe',
      };
      
      const response = await api.connectWallet(userData);
      setUser(response.data.user);
      
      // Guardar userId en localStorage
      localStorage.setItem('user_id', response.data.user.id);
      
      toast.success('Wallet conectada exitosamente! 🎉', { id: 'wallet-connect' });
      
      // Obtener balance
      const balanceResponse = await api.getBalance(response.data.user.id);
      setBalance(balanceResponse.data);
      
    } catch (err: any) {
      toast.error('Error al conectar wallet', { id: 'wallet-connect' });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const disconnect = () => {
    disconnectWallet();
    setConnected(false);
    setAddress(null);
    setUser(null);
    setBalance(null);
    localStorage.removeItem('user_id');
    toast.info('Wallet desconectada');
  };

  const refreshBalance = async () => {
    if (user?.id) {
      try {
        const response = await api.getBalance(user.id);
        setBalance(response.data);
      } catch (err) {
        console.error('Error refreshing balance:', err);
      }
    }
  };

  const convertCurrency = async (amount: number, from: 'SOL' | 'PEN') => {
    if (!user?.id) {
      toast.error('Debes conectar tu wallet primero');
      return;
    }

    try {
      toast.loading('Convirtiendo...', { id: 'convert' });
      const response = await api.convertToUSDC(user.id, amount, from);
      toast.success(
        `✅ ${amount} ${from} → ${response.data.usdcAmount.toFixed(2)} USDC`,
        { id: 'convert' }
      );
      await refreshBalance();
      return response.data;
    } catch (err: any) {
      toast.error('Error en conversión', { id: 'convert' });
      throw err;
    }
  };

  return {
    connected,
    address,
    user,
    balance,
    loading,
    connect,
    disconnect,
    refreshBalance,
    convertCurrency,
  };
};

// Hook para obtener el userId actual
export const useCurrentUser = () => {
  const userId = localStorage.getItem('user_id') || 'user-maria-001';
  const userName = localStorage.getItem('user_name') || 'María López';
  
  return {
    userId,
    userName,
  };
};

