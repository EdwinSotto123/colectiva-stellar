// Servicio para gestión de votaciones DAO
import { Vote, LocationVote, ProviderVote, Location, Provider } from '../types';
import { db, getCampaignById, updateCampaign } from '../db/mock';
import blockchainService from './blockchainService';
import { v4 as uuidv4 } from 'uuid';

class VoteService {
  
  /**
   * Inicia votación para elegir centro de acopio
   */
  async startLocationVote(
    campaignId: string,
    locations: Location[]
  ): Promise<LocationVote> {
    console.log(`🗳️ Iniciando votación de ubicación para campaña ${campaignId}`);
    
    const campaign = getCampaignById(campaignId);
    if (!campaign) {
      throw new Error('Campaña no encontrada');
    }

    const locationVote: LocationVote = {
      id: uuidv4(),
      campaignId,
      locations: locations.map(loc => ({ ...loc, votes: 0, votingPower: 0 })),
      totalVotes: 0,
      startTime: new Date(),
      endTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 horas
      status: 'active',
    };

    // Actualizar campaña
    await updateCampaign(campaignId, {
      locationVote,
      status: 'voting-location',
    });

    console.log(`✅ Votación de ubicación iniciada`);
    return locationVote;
  }

  /**
   * Vota por un centro de acopio
   */
  async voteForLocation(
    campaignId: string,
    userId: string,
    locationId: string
  ): Promise<Vote> {
    console.log(`🗳️ Usuario ${userId} votando por ubicación ${locationId}`);
    
    const campaign = getCampaignById(campaignId);
    if (!campaign || !campaign.locationVote) {
      throw new Error('Votación no encontrada');
    }

    if (campaign.locationVote.status !== 'active') {
      throw new Error('La votación ya finalizó');
    }

    // Verificar que el usuario sea participante
    const participant = campaign.participants.find(p => p.userId === userId);
    if (!participant) {
      throw new Error('No eres participante de esta campaña');
    }

    if (participant.hasVoted) {
      throw new Error('Ya has votado');
    }

    // El poder de voto es proporcional a la cantidad comprada
    const votingPower = participant.quantity;
    const user = db.users.get(userId);
    
    // Registrar voto en blockchain
    const voteTx = await blockchainService.submitVote(
      participant.walletAddress,
      campaign.contractAddress,
      locationId,
      votingPower
    );

    // Crear registro de voto
    const vote: Vote = {
      id: uuidv4(),
      campaignId,
      voterId: userId,
      voterName: user?.name || 'Usuario',
      voteType: 'location',
      optionId: locationId,
      votingPower,
      transactionHash: voteTx.hash,
      timestamp: new Date(),
    };

    db.votes.set(vote.id, vote);

    // Actualizar conteo de votos
    const updatedLocations = campaign.locationVote.locations.map(loc => {
      if (loc.id === locationId) {
        return {
          ...loc,
          votes: loc.votes + 1,
          votingPower: loc.votingPower + votingPower,
        };
      }
      return loc;
    });

    const updatedLocationVote: LocationVote = {
      ...campaign.locationVote,
      locations: updatedLocations,
      totalVotes: campaign.locationVote.totalVotes + 1,
    };

    // Marcar participante como votado
    const updatedParticipants = campaign.participants.map(p => 
      p.userId === userId ? { ...p, hasVoted: true } : p
    );

    // Verificar si todos votaron
    const allVoted = updatedParticipants.every(p => p.hasVoted);
    if (allVoted) {
      // Determinar ganador
      const winner = updatedLocations.reduce((prev, current) => 
        current.votingPower > prev.votingPower ? current : prev
      );
      
      updatedLocationVote.status = 'completed';
      updatedLocationVote.winnerLocationId = winner.id;
      
      console.log(`🎉 Ubicación ganadora: ${winner.name} con ${winner.votingPower} poder de voto`);
      
      // Actualizar campaña con ubicación seleccionada
      await updateCampaign(campaignId, {
        locationVote: updatedLocationVote,
        selectedLocation: winner,
        participants: updatedParticipants,
        status: 'ai-negotiating', // Pasar a negociación de proveedores
      });
    } else {
      await updateCampaign(campaignId, {
        locationVote: updatedLocationVote,
        participants: updatedParticipants,
      });
    }

    console.log(`✅ Voto registrado exitosamente`);
    return vote;
  }

  /**
   * Inicia votación para elegir proveedor
   */
  async startProviderVote(
    campaignId: string,
    providers: Provider[]
  ): Promise<ProviderVote> {
    console.log(`🗳️ Iniciando votación de proveedor para campaña ${campaignId}`);
    
    const campaign = getCampaignById(campaignId);
    if (!campaign) {
      throw new Error('Campaña no encontrada');
    }

    const providerVote: ProviderVote = {
      id: uuidv4(),
      campaignId,
      providers: providers.map(prov => ({ ...prov, votes: 0, votingPower: 0 })),
      totalVotes: 0,
      startTime: new Date(),
      endTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 horas
      status: 'active',
    };

    // Resetear hasVoted para nueva votación
    const resetParticipants = campaign.participants.map(p => ({ ...p, hasVoted: false }));

    await updateCampaign(campaignId, {
      providerVote,
      status: 'voting-provider',
      participants: resetParticipants,
    });

    console.log(`✅ Votación de proveedor iniciada`);
    return providerVote;
  }

  /**
   * Vota por un proveedor
   */
  async voteForProvider(
    campaignId: string,
    userId: string,
    providerId: string
  ): Promise<Vote> {
    console.log(`🗳️ Usuario ${userId} votando por proveedor ${providerId}`);
    
    const campaign = getCampaignById(campaignId);
    if (!campaign || !campaign.providerVote) {
      throw new Error('Votación no encontrada');
    }

    if (campaign.providerVote.status !== 'active') {
      throw new Error('La votación ya finalizó');
    }

    const participant = campaign.participants.find(p => p.userId === userId);
    if (!participant) {
      throw new Error('No eres participante de esta campaña');
    }

    if (participant.hasVoted) {
      throw new Error('Ya has votado');
    }

    const votingPower = participant.quantity;
    const user = db.users.get(userId);
    
    // Registrar voto en blockchain
    const voteTx = await blockchainService.submitVote(
      participant.walletAddress,
      campaign.contractAddress,
      providerId,
      votingPower
    );

    const vote: Vote = {
      id: uuidv4(),
      campaignId,
      voterId: userId,
      voterName: user?.name || 'Usuario',
      voteType: 'provider',
      optionId: providerId,
      votingPower,
      transactionHash: voteTx.hash,
      timestamp: new Date(),
    };

    db.votes.set(vote.id, vote);

    // Actualizar conteo
    const updatedProviders = campaign.providerVote.providers.map(prov => {
      if (prov.id === providerId) {
        return {
          ...prov,
          votes: prov.votes + 1,
          votingPower: prov.votingPower + votingPower,
        };
      }
      return prov;
    });

    const updatedProviderVote: ProviderVote = {
      ...campaign.providerVote,
      providers: updatedProviders,
      totalVotes: campaign.providerVote.totalVotes + 1,
    };

    const updatedParticipants = campaign.participants.map(p => 
      p.userId === userId ? { ...p, hasVoted: true } : p
    );

    // Verificar si todos votaron
    const allVoted = updatedParticipants.every(p => p.hasVoted);
    if (allVoted) {
      const winner = updatedProviders.reduce((prev, current) => 
        current.votingPower > prev.votingPower ? current : prev
      );
      
      updatedProviderVote.status = 'completed';
      updatedProviderVote.winnerProviderId = winner.id;
      
      console.log(`🎉 Proveedor ganador: ${winner.name} con ${winner.votingPower} poder de voto`);
      
      await updateCampaign(campaignId, {
        providerVote: updatedProviderVote,
        selectedProvider: winner,
        participants: updatedParticipants,
        status: 'provider-selected',
      });
    } else {
      await updateCampaign(campaignId, {
        providerVote: updatedProviderVote,
        participants: updatedParticipants,
      });
    }

    console.log(`✅ Voto registrado exitosamente`);
    return vote;
  }

  /**
   * Obtiene votos de una campaña
   */
  getVotes(campaignId: string, voteType?: 'location' | 'provider'): Vote[] {
    const votes = Array.from(db.votes.values()).filter(v => v.campaignId === campaignId);
    
    if (voteType) {
      return votes.filter(v => v.voteType === voteType);
    }
    
    return votes;
  }

  /**
   * Obtiene resultado de votación de ubicación
   */
  getLocationVoteResult(campaignId: string): LocationVote | undefined {
    const campaign = getCampaignById(campaignId);
    return campaign?.locationVote;
  }

  /**
   * Obtiene resultado de votación de proveedor
   */
  getProviderVoteResult(campaignId: string): ProviderVote | undefined {
    const campaign = getCampaignById(campaignId);
    return campaign?.providerVote;
  }
}

export default new VoteService();

