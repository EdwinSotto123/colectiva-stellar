// API Client para conectar con el backend
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error en la petición');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // ==================== CAMPAIGNS ====================

  async getCampaigns(filters?: {
    status?: string;
    category?: string;
    userId?: string;
  }) {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.category) params.append('category', filters.category);
    if (filters?.userId) params.append('userId', filters.userId);

    const query = params.toString() ? `?${params.toString()}` : '';
    return this.request<any>(`/campaigns${query}`);
  }

  async getCampaign(id: string) {
    return this.request<any>(`/campaigns/${id}`);
  }

  async createCampaign(data: {
    productName: string;
    category: string;
    imageUrl: string;
    creatorId: string;
    creatorQuantity: number;
    targetPrice: number;
    priceRetail: number;
    minParticipants: number;
    maxParticipants: number;
    deadlineDays: number;
    description: string;
  }) {
    return this.request<any>('/campaigns', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async joinCampaign(campaignId: string, userId: string, quantity: number) {
    return this.request<any>(`/campaigns/${campaignId}/join`, {
      method: 'POST',
      body: JSON.stringify({ userId, quantity }),
    });
  }

  async startAINegotiation(campaignId: string) {
    return this.request<any>(`/campaigns/${campaignId}/ai-negotiate`, {
      method: 'POST',
    });
  }

  async voteForLocation(campaignId: string, userId: string, locationId: string) {
    return this.request<any>(`/campaigns/${campaignId}/vote/location`, {
      method: 'POST',
      body: JSON.stringify({ userId, locationId }),
    });
  }

  async voteForProvider(campaignId: string, userId: string, providerId: string) {
    return this.request<any>(`/campaigns/${campaignId}/vote/provider`, {
      method: 'POST',
      body: JSON.stringify({ userId, providerId }),
    });
  }

  async getLocationVoteResults(campaignId: string) {
    return this.request<any>(`/campaigns/${campaignId}/votes/location`);
  }

  async getProviderVoteResults(campaignId: string) {
    return this.request<any>(`/campaigns/${campaignId}/votes/provider`);
  }

  async generateQR(campaignId: string, userId: string) {
    return this.request<any>(`/campaigns/${campaignId}/generate-qr`, {
      method: 'POST',
      body: JSON.stringify({ userId }),
    });
  }

  async getStatistics() {
    return this.request<any>('/campaigns/stats/general');
  }

  // ==================== WALLET ====================

  async createWallet(data: { name: string; email?: string; phone?: string }) {
    return this.request<any>('/wallet/create', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async connectWallet(data: {
    walletAddress: string;
    name: string;
    email?: string;
    phone?: string;
  }) {
    return this.request<any>('/wallet/connect', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getWallet(userId: string) {
    return this.request<any>(`/wallet/${userId}`);
  }

  async getBalance(userId: string) {
    return this.request<any>(`/wallet/${userId}/balance`);
  }

  async convertToUSDC(userId: string, amount: number, from: 'SOL' | 'PEN') {
    return this.request<any>(`/wallet/${userId}/convert`, {
      method: 'POST',
      body: JSON.stringify({ amount, from }),
    });
  }

  async getTransactions(userId: string) {
    return this.request<any>(`/wallet/${userId}/transactions`);
  }

  async getUser(userId: string) {
    return this.request<any>(`/wallet/user/${userId}`);
  }

  // ==================== QR CODES ====================

  async validateQR(qrData: string, coordinatorId: string) {
    return this.request<any>('/qr/validate', {
      method: 'POST',
      body: JSON.stringify({ qrData, coordinatorId }),
    });
  }

  async getQRCode(campaignId: string, userId: string) {
    return this.request<any>(`/qr/${campaignId}/${userId}`);
  }

  async generateAllQRs(campaignId: string) {
    return this.request<any>(`/qr/generate-all/${campaignId}`, {
      method: 'POST',
    });
  }
}

export const api = new ApiClient(API_URL);
export default api;

