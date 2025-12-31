// Servicio para gestión de wallets
import { WalletInfo, User } from '../types';
import { db, createUser } from '../db/mock';
import blockchainService from './blockchainService';
import { v4 as uuidv4 } from 'uuid';

class WalletService {

  /**
   * Crea una nueva wallet para un usuario (Account Abstraction simulado)
   */
  async createWallet(userData: {
    name: string;
    email?: string;
    phone?: string;
  }): Promise<{ user: User; wallet: WalletInfo }> {
    console.log(`👛 Creando wallet para ${userData.name}...`);

    // Generar wallet con Account Abstraction (simulado)
    const { address } = blockchainService.generateWallet();

    const user: User = {
      id: uuidv4(),
      name: userData.name,
      walletAddress: address,
      email: userData.email,
      phone: userData.phone,
      reputation: 100,
      totalSavings: 0,
      campaignsParticipated: 0,
      createdAt: new Date(),
    };

    createUser(user);

    const wallet = await blockchainService.getWalletInfo(address);

    console.log(`✅ Wallet creada: ${address.slice(0, 10)}...`);
    return { user, wallet };
  }

  /**
   * Obtiene información de wallet
   */
  async getWallet(userId: string): Promise<WalletInfo | null> {
    const user = db.users.get(userId);
    if (!user) {
      return null;
    }

    const wallet = await blockchainService.getWalletInfo(user.walletAddress);
    return wallet;
  }

  /**
   * Conecta una wallet existente (Web3 wallet)
   */
  async connectWallet(walletAddress: string, userData: {
    name: string;
    email?: string;
    phone?: string;
  }): Promise<{ user: User; wallet: WalletInfo }> {
    console.log(`🔗 Conectando wallet ${walletAddress.slice(0, 10)}...`);

    // Verificar si ya existe un usuario con esta wallet
    const existingUser = Array.from(db.users.values()).find(
      u => u.walletAddress.toLowerCase() === walletAddress.toLowerCase()
    );

    if (existingUser) {
      const wallet = await blockchainService.getWalletInfo(walletAddress);
      console.log(`✅ Wallet ya conectada`);
      return { user: existingUser, wallet };
    }

    // Crear nuevo usuario con wallet existente
    const user: User = {
      id: uuidv4(),
      name: userData.name,
      walletAddress,
      email: userData.email,
      phone: userData.phone,
      reputation: 100,
      totalSavings: 0,
      campaignsParticipated: 0,
      createdAt: new Date(),
    };

    createUser(user);
    const wallet = await blockchainService.getWalletInfo(walletAddress);

    console.log(`✅ Nueva wallet conectada`);
    return { user, wallet };
  }

  /**
   * Obtiene el balance de un usuario
   */
  async getBalance(userId: string): Promise<{
    USDC: number;
    XLM: number;
    PEN: number;
  } | null> {
    const user = db.users.get(userId);
    if (!user) {
      return null;
    }

    const wallet = await blockchainService.getWalletInfo(user.walletAddress);
    return wallet.balance;
  }

  /**
   * Simula conversión de moneda fiat a USDC
   */
  async convertToUSDC(
    userId: string,
    amount: number,
    from: 'XLM' | 'PEN'
  ): Promise<{
    success: boolean;
    usdcAmount: number;
    transactionHash: string;
  }> {
    console.log(`💱 Convirtiendo ${amount} ${from} a USDC para usuario ${userId}...`);

    const user = db.users.get(userId);
    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    const usdcAmount = await blockchainService.convertToUSDC(amount, from);

    // Generar tx hash simulado
    const txHash = '0x' + Buffer.from(Math.random().toString()).toString('hex');

    console.log(`✅ Conversión exitosa: ${usdcAmount.toFixed(2)} USDC`);

    return {
      success: true,
      usdcAmount,
      transactionHash: txHash,
    };
  }

  /**
   * Obtiene historial de transacciones de un usuario
   */
  async getTransactionHistory(userId: string): Promise<any[]> {
    const user = db.users.get(userId);
    if (!user) {
      return [];
    }

    // Obtener transacciones simuladas
    const transactions = Array.from(db.transactions.values())
      .filter(tx => tx.userId === userId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    return transactions;
  }

  /**
   * Actualiza la reputación de un usuario
   */
  updateReputation(userId: string, change: number): User | undefined {
    const user = db.users.get(userId);
    if (!user) {
      return undefined;
    }

    user.reputation = Math.max(0, Math.min(100, user.reputation + change));
    db.users.set(userId, user);

    console.log(`📊 Reputación actualizada: ${user.name} → ${user.reputation}`);
    return user;
  }

  /**
   * Actualiza el ahorro total de un usuario
   */
  updateTotalSavings(userId: string, savingsAmount: number): User | undefined {
    const user = db.users.get(userId);
    if (!user) {
      return undefined;
    }

    user.totalSavings += savingsAmount;
    db.users.set(userId, user);

    console.log(`💰 Ahorro total actualizado: ${user.name} → S/${user.totalSavings}`);
    return user;
  }

  /**
   * Obtiene todos los usuarios
   */
  getAllUsers(): User[] {
    return Array.from(db.users.values());
  }

  /**
   * Obtiene un usuario por ID
   */
  getUser(userId: string): User | undefined {
    return db.users.get(userId);
  }

  /**
   * Obtiene un usuario por dirección de wallet
   */
  getUserByWallet(walletAddress: string): User | undefined {
    return Array.from(db.users.values()).find(
      u => u.walletAddress.toLowerCase() === walletAddress.toLowerCase()
    );
  }
}

export default new WalletService();

