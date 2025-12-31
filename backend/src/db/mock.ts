// Base de datos simulada en memoria para Colectiva
import { Campaign, User, Vote, Transaction, AINegotiation, QRCode, Notification } from '../types';

// Storage en memoria
export const db = {
  users: new Map<string, User>(),
  campaigns: new Map<string, Campaign>(),
  votes: new Map<string, Vote>(),
  transactions: new Map<string, Transaction>(),
  aiNegotiations: new Map<string, AINegotiation>(),
  qrCodes: new Map<string, QRCode>(),
  notifications: new Map<string, Notification>(),
};

// Usuario de ejemplo (María López del frontend)
const mariaLopez: User = {
  id: 'user-maria-001',
  name: 'María López',
  walletAddress: '0x04d9f0e0a0e0b0c0d0e0f0a0b0c0d0e0f0a0b0c0d0',
  email: 'maria.lopez@gmail.com',
  phone: '+51987654321',
  reputation: 98,
  totalSavings: 380,
  campaignsParticipated: 12,
  createdAt: new Date('2024-11-01'),
};

db.users.set(mariaLopez.id, mariaLopez);

// Campañas de ejemplo (del Dashboard)
const campaignsData: Campaign[] = [
  {
    id: '1',
    productName: 'Arroz Paisana 50kg',
    category: 'Alimentos',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop',
    creatorId: 'user-maria-001',
    creatorQuantity: 5,
    targetPrice: 83,
    priceRetail: 120,
    minParticipants: 30,
    maxParticipants: 50,
    currentParticipants: 38,
    totalQuantity: 152,
    deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    description: 'Arroz de calidad para bodegas de SJL',
    status: 'active',
    contractAddress: '0x04d9f0e0a0e0b0c0d0e0f0a0b0c0d0e0f0a0b0c0d0',
    escrowAddress: '0x05a8e1f1b1c1d1e1f1a1b1c1d1e1f1a1b1c1d1e1f1',
    totalEscrowed: 12616,
    participants: [],
    createdAt: new Date('2025-10-22'),
    updatedAt: new Date(),
  },
  {
    id: '2',
    productName: 'Azúcar Cartavio 50kg',
    category: 'Alimentos',
    imageUrl: 'https://images.unsplash.com/photo-1606302960394-05ebeddbd7d4?w=400&h=400&fit=crop',
    creatorId: 'user-juan-002',
    creatorQuantity: 3,
    targetPrice: 75,
    priceRetail: 105,
    minParticipants: 30,
    maxParticipants: 50,
    currentParticipants: 50,
    totalQuantity: 187,
    deadline: new Date(Date.now()),
    description: 'Azúcar para comerciantes de Lima Este',
    status: 'voting-location',
    contractAddress: '0x06b7d2e2c2d2e2f2a2b2c2d2e2f2a2b2c2d2e2f2',
    escrowAddress: '0x07c8e3f3d3e3f3a3b3c3d3e3f3a3b3c3d3e3f3',
    totalEscrowed: 14025,
    participants: [],
    locationVote: {
      id: 'vote-loc-002',
      campaignId: '2',
      locations: [
        {
          id: 'loc-001',
          name: 'Almacén Pedro - SJL',
          address: 'Av. Próceres 1234, SJL',
          district: 'San Juan de Lurigancho',
          coordinatorName: 'Pedro García',
          coordinatorPhone: '+51912345678',
          capacity: 200,
          distance: '2.1km',
          votes: 28,
          votingPower: 94,
          coordinates: { lat: -12.0000, lng: -77.0000 },
        },
        {
          id: 'loc-002',
          name: 'Centro Comunal Ate',
          address: 'Jr. Los Andes 567, Ate',
          district: 'Ate',
          coordinatorName: 'Rosa Mendoza',
          coordinatorPhone: '+51923456789',
          capacity: 150,
          distance: '5.3km',
          votes: 15,
          votingPower: 48,
          coordinates: { lat: -12.0200, lng: -76.9800 },
        },
        {
          id: 'loc-003',
          name: 'Bodega Central Santa Anita',
          address: 'Av. Carretera Central 890, Santa Anita',
          district: 'Santa Anita',
          coordinatorName: 'Carlos Quispe',
          coordinatorPhone: '+51934567890',
          capacity: 180,
          distance: '6.8km',
          votes: 7,
          votingPower: 27,
          coordinates: { lat: -12.0400, lng: -76.9600 },
        },
      ],
      totalVotes: 50,
      startTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
      endTime: new Date(Date.now() + 22 * 60 * 60 * 1000),
      status: 'active',
    },
    createdAt: new Date('2025-10-19'),
    updatedAt: new Date(),
  },
  {
    id: '3',
    productName: 'Aceite Primor 1L x24',
    category: 'Alimentos',
    imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop',
    creatorId: 'user-carmen-003',
    creatorQuantity: 4,
    targetPrice: 92,
    priceRetail: 135,
    minParticipants: 30,
    maxParticipants: 50,
    currentParticipants: 50,
    totalQuantity: 168,
    deadline: new Date(Date.now()),
    description: 'Aceite para bodegas de Comas',
    status: 'voting-provider',
    contractAddress: '0x08d9e4f4e4f4a4b4c4d4e4f4a4b4c4d4e4f4',
    escrowAddress: '0x09eaf5g5f5g5b5c5d5e5f5a5b5c5d5e5f5g5',
    totalEscrowed: 15456,
    participants: [],
    selectedLocation: {
      id: 'loc-001',
      name: 'Almacén Pedro - SJL',
      address: 'Av. Próceres 1234, SJL',
      district: 'San Juan de Lurigancho',
      coordinatorName: 'Pedro García',
      coordinatorPhone: '+51912345678',
      capacity: 200,
      distance: '2.8km',
      votes: 32,
      votingPower: 112,
      coordinates: { lat: -12.0000, lng: -77.0000 },
    },
    providerVote: {
      id: 'vote-prov-003',
      campaignId: '3',
      providers: [
        {
          id: 'prov-001',
          name: 'Juan Pérez',
          company: 'Distribuidora El Sol SAC',
          pricePerUnit: 83,
          score: 92,
          deliveryTime: '3-5 días',
          minimumOrder: 100,
          votes: 22,
          votingPower: 76,
          location: 'Ate, Lima',
          reputation: 4.8,
          totalDeliveries: 245,
          aiRecommendation: true,
        },
        {
          id: 'prov-002',
          name: 'Rosa Martínez',
          company: 'Importadora Lima EIRL',
          pricePerUnit: 87,
          score: 78,
          deliveryTime: '5-7 días',
          minimumOrder: 150,
          votes: 18,
          votingPower: 58,
          location: 'Villa El Salvador, Lima',
          reputation: 4.3,
          totalDeliveries: 156,
        },
        {
          id: 'prov-003',
          name: 'Carlos Rodríguez',
          company: 'Mayorista Central SAC',
          pricePerUnit: 80,
          score: 85,
          deliveryTime: '4-6 días',
          minimumOrder: 120,
          votes: 10,
          votingPower: 34,
          location: 'La Victoria, Lima',
          reputation: 4.5,
          totalDeliveries: 198,
        },
      ],
      totalVotes: 50,
      startTime: new Date(Date.now() - 1 * 60 * 60 * 1000),
      endTime: new Date(Date.now() + 23 * 60 * 60 * 1000),
      status: 'active',
    },
    createdAt: new Date('2025-10-16'),
    updatedAt: new Date(),
  },
];

campaignsData.forEach(campaign => {
  db.campaigns.set(campaign.id, campaign);
});

// Helper functions
export const getAllCampaigns = (): Campaign[] => {
  return Array.from(db.campaigns.values());
};

export const getCampaignById = (id: string): Campaign | undefined => {
  return db.campaigns.get(id);
};

export const createCampaign = (campaign: Campaign): Campaign => {
  db.campaigns.set(campaign.id, campaign);
  return campaign;
};

export const updateCampaign = (id: string, updates: Partial<Campaign>): Campaign | undefined => {
  const campaign = db.campaigns.get(id);
  if (campaign) {
    const updated = { ...campaign, ...updates, updatedAt: new Date() };
    db.campaigns.set(id, updated);
    return updated;
  }
  return undefined;
};

export const getUserById = (id: string): User | undefined => {
  return db.users.get(id);
};

export const createUser = (user: User): User => {
  db.users.set(user.id, user);
  return user;
};

// Inicializar algunos votos de ejemplo
const exampleVote: Vote = {
  id: 'vote-001',
  campaignId: '2',
  voterId: 'user-maria-001',
  voterName: 'María López',
  voteType: 'location',
  optionId: 'loc-001',
  votingPower: 5,
  transactionHash: '0x1234567890abcdef',
  timestamp: new Date(),
};

db.votes.set(exampleVote.id, exampleVote);

console.log('✅ Base de datos simulada inicializada con éxito');

