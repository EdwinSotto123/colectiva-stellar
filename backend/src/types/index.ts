// Types para la plataforma Colectiva

export interface User {
  id: string;
  name: string;
  walletAddress: string;
  email?: string;
  phone?: string;
  reputation: number;
  totalSavings: number;
  campaignsParticipated: number;
  createdAt: Date;
}

export interface Campaign {
  id: string;
  productName: string;
  category: string;
  imageUrl: string;
  creatorId: string;
  creatorQuantity: number;
  targetPrice: number;
  priceRetail: number;
  minParticipants: number;
  maxParticipants: number;
  currentParticipants: number;
  totalQuantity: number;
  deadline: Date;
  description: string;
  status: CampaignStatus;
  contractAddress: string;
  escrowAddress: string;
  totalEscrowed: number;
  participants: Participant[];
  votes?: Vote[];
  locationVote?: LocationVote;
  providerVote?: ProviderVote;
  selectedProvider?: Provider;
  selectedLocation?: Location;
  aiNegotiationId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type CampaignStatus =
  | 'draft'
  | 'active'
  | 'funding'
  | 'ai-negotiating'
  | 'voting-location'
  | 'voting-provider'
  | 'provider-selected'
  | 'in-delivery'
  | 'ready-pickup'
  | 'completed'
  | 'cancelled'
  | 'refunded';

export interface Participant {
  userId: string;
  userName: string;
  walletAddress: string;
  quantity: number;
  amountPaid: number;
  transactionHash: string;
  joinedAt: Date;
  hasVoted: boolean;
  hasPickedUp: boolean;
  pickupQrCode?: string;
}

export interface Vote {
  id: string;
  campaignId: string;
  voterId: string;
  voterName: string;
  voteType: 'location' | 'provider';
  optionId: string;
  votingPower: number;
  transactionHash: string;
  timestamp: Date;
}

export interface LocationVote {
  id: string;
  campaignId: string;
  locations: Location[];
  totalVotes: number;
  startTime: Date;
  endTime: Date;
  status: 'active' | 'completed';
  winnerLocationId?: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  district: string;
  coordinatorName: string;
  coordinatorPhone: string;
  capacity: number;
  distance: string;
  votes: number;
  votingPower: number;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface ProviderVote {
  id: string;
  campaignId: string;
  providers: Provider[];
  totalVotes: number;
  startTime: Date;
  endTime: Date;
  status: 'active' | 'completed';
  winnerProviderId?: string;
}

export interface Provider {
  id: string;
  name: string;
  company: string;
  pricePerUnit: number;
  score: number;
  deliveryTime: string;
  minimumOrder: number;
  votes: number;
  votingPower: number;
  location: string;
  reputation: number;
  totalDeliveries: number;
  aiRecommendation?: boolean;
}

export interface AINegotiation {
  id: string;
  campaignId: string;
  status: 'pending' | 'in-progress' | 'completed' | 'failed';
  providersContacted: number;
  quotations: Provider[];
  bestPrice: number;
  averagePrice: number;
  savings: number;
  startedAt: Date;
  completedAt?: Date;
  aiModel: string;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'refund' | 'payment' | 'fee';
  campaignId: string;
  userId: string;
  amount: number;
  currency: 'USDC' | 'XLM' | 'PEN';
  status: 'pending' | 'confirmed' | 'failed';
  transactionHash: string;
  blockNumber?: number;
  timestamp: Date;
}

export interface SmartContract {
  address: string;
  type: 'escrow' | 'dao' | 'campaign';
  deployedAt: Date;
  campaignId?: string;
  balance: number;
  participants: number;
  status: 'active' | 'completed' | 'cancelled';
}

export interface QRCode {
  id: string;
  campaignId: string;
  userId: string;
  quantity: number;
  productName: string;
  pickupLocation: string;
  validUntil: Date;
  used: boolean;
  usedAt?: Date;
  qrData: string;
  qrImage: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'campaign-joined' | 'goal-reached' | 'voting-started' | 'delivery-ready' | 'refund';
  title: string;
  message: string;
  campaignId?: string;
  read: boolean;
  createdAt: Date;
}

// Blockchain types
export interface BlockchainTransaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  blockNumber: number;
  timestamp: number;
  status: 'success' | 'pending' | 'failed';
}

export interface WalletInfo {
  address: string;
  balance: {
    USDC: number;
    XLM: number;
    PEN: number;
  };
  transactions: BlockchainTransaction[];
}

