// Hook para gestionar campañas
import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { toast } from 'sonner';

export const useCampaigns = (filters?: {
  status?: string;
  category?: string;
  userId?: string;
}) => {
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const response = await api.getCampaigns(filters);
      setCampaigns(response.data || []);
      setError(null);
    } catch (err: any) {
      setError(err.message);
      toast.error('Error al cargar campañas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, [filters?.status, filters?.category, filters?.userId]);

  const refresh = () => {
    fetchCampaigns();
  };

  return {
    campaigns,
    loading,
    error,
    refresh,
  };
};

export const useCampaign = (id: string) => {
  const [campaign, setCampaign] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCampaign = async () => {
    try {
      setLoading(true);
      const response = await api.getCampaign(id);
      setCampaign(response.data);
      setError(null);
    } catch (err: any) {
      setError(err.message);
      toast.error('Error al cargar campaña');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchCampaign();
    }
  }, [id]);

  const refresh = () => {
    fetchCampaign();
  };

  return {
    campaign,
    loading,
    error,
    refresh,
  };
};

export const useCreateCampaign = () => {
  const [loading, setLoading] = useState(false);

  const createCampaign = async (data: {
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
  }) => {
    try {
      setLoading(true);
      const response = await api.createCampaign(data);
      toast.success(response.message || '¡Campaña creada exitosamente! 🎉');
      return response.data;
    } catch (err: any) {
      toast.error(err.message || 'Error al crear campaña');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    createCampaign,
    loading,
  };
};

export const useJoinCampaign = () => {
  const [loading, setLoading] = useState(false);

  const joinCampaign = async (
    campaignId: string,
    userId: string,
    quantity: number
  ) => {
    try {
      setLoading(true);
      const response = await api.joinCampaign(campaignId, userId, quantity);
      toast.success(response.message || '¡Te has unido a la campaña! 🎉');
      return response.data;
    } catch (err: any) {
      toast.error(err.message || 'Error al unirse a la campaña');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    joinCampaign,
    loading,
  };
};

export const useVote = () => {
  const [loading, setLoading] = useState(false);

  const voteForLocation = async (
    campaignId: string,
    userId: string,
    locationId: string
  ) => {
    try {
      setLoading(true);
      const response = await api.voteForLocation(campaignId, userId, locationId);
      toast.success(response.message || '🗳️ Voto registrado exitosamente');
      return response.data;
    } catch (err: any) {
      toast.error(err.message || 'Error al votar');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const voteForProvider = async (
    campaignId: string,
    userId: string,
    providerId: string
  ) => {
    try {
      setLoading(true);
      const response = await api.voteForProvider(campaignId, userId, providerId);
      toast.success(response.message || '🗳️ Voto registrado exitosamente');
      return response.data;
    } catch (err: any) {
      toast.error(err.message || 'Error al votar');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    voteForLocation,
    voteForProvider,
    loading,
  };
};

