// Servicio de IA para negociación automática con proveedores
import { AINegotiation, Provider } from '../types';
import { getCampaignById, updateCampaign } from '../db/mock';
import { v4 as uuidv4 } from 'uuid';

class AINegotiationService {
  
  /**
   * Inicia negociación automática con IA
   */
  async startNegotiation(campaignId: string): Promise<AINegotiation> {
    console.log(`🤖 Iniciando negociación IA para campaña ${campaignId}...`);
    
    const campaign = getCampaignById(campaignId);
    if (!campaign) {
      throw new Error('Campaña no encontrada');
    }

    const negotiationId = uuidv4();
    
    const negotiation: AINegotiation = {
      id: negotiationId,
      campaignId,
      status: 'in-progress',
      providersContacted: 0,
      quotations: [],
      bestPrice: 0,
      averagePrice: 0,
      savings: 0,
      startedAt: new Date(),
      aiModel: 'gpt-4-turbo',
    };

    // Simular proceso de negociación
    await this.simulateNegotiation(negotiation, campaign.productName, campaign.totalQuantity, campaign.targetPrice);
    
    console.log(`✅ Negociación completada. ${negotiation.quotations.length} proveedores cotizados`);
    
    return negotiation;
  }

  /**
   * Simula el proceso de negociación con proveedores
   */
  private async simulateNegotiation(
    negotiation: AINegotiation,
    productName: string,
    quantity: number,
    targetPrice: number
  ): Promise<void> {
    console.log(`📞 IA contactando proveedores para ${productName}...`);
    
    // Generar proveedores simulados
    const providerNames = [
      { name: 'Juan Pérez', company: 'Distribuidora El Sol SAC', location: 'Ate, Lima', reputation: 4.8, deliveries: 245 },
      { name: 'Rosa Martínez', company: 'Importadora Lima EIRL', location: 'Villa El Salvador, Lima', reputation: 4.3, deliveries: 156 },
      { name: 'Carlos Rodríguez', company: 'Mayorista Central SAC', location: 'La Victoria, Lima', reputation: 4.5, deliveries: 198 },
      { name: 'Ana Torres', company: 'Comercial Andina SAC', location: 'San Juan de Lurigancho, Lima', reputation: 4.6, deliveries: 178 },
      { name: 'Miguel Quispe', company: 'Distribuciones Norte EIRL', location: 'Los Olivos, Lima', reputation: 4.4, deliveries: 134 },
    ];

    const providers: Provider[] = [];

    for (let i = 0; i < providerNames.length; i++) {
      await this.delay(800); // Simular tiempo de negociación
      
      const providerInfo = providerNames[i];
      
      // Generar precio con variación aleatoria cerca del target
      const priceVariation = (Math.random() - 0.5) * 0.15; // ±15%
      const price = Math.round(targetPrice * (1 + priceVariation));
      
      // Calcular score (precio + reputación + tiempo de entrega)
      const priceScore = Math.max(0, 100 - Math.abs((price - targetPrice) / targetPrice * 100));
      const reputationScore = (providerInfo.reputation / 5) * 100;
      const deliveryScore = Math.random() * 20 + 60;
      const totalScore = Math.round((priceScore * 0.5) + (reputationScore * 0.3) + (deliveryScore * 0.2));
      
      const provider: Provider = {
        id: uuidv4(),
        name: providerInfo.name,
        company: providerInfo.company,
        pricePerUnit: price,
        score: totalScore,
        deliveryTime: `${3 + Math.floor(Math.random() * 4)}-${5 + Math.floor(Math.random() * 3)} días`,
        minimumOrder: Math.floor(quantity * 0.6) + Math.floor(Math.random() * 50),
        votes: 0,
        votingPower: 0,
        location: providerInfo.location,
        reputation: providerInfo.reputation,
        totalDeliveries: providerInfo.deliveries,
        aiRecommendation: false,
      };

      providers.push(provider);
      negotiation.providersContacted++;
      
      console.log(`  ✓ Cotización recibida de ${provider.company}: S/${price} (Score: ${totalScore})`);
    }

    // Ordenar por score y marcar el mejor
    providers.sort((a, b) => b.score - a.score);
    if (providers.length > 0) {
      providers[0].aiRecommendation = true;
    }

    // Calcular métricas
    negotiation.quotations = providers;
    negotiation.bestPrice = Math.min(...providers.map(p => p.pricePerUnit));
    negotiation.averagePrice = providers.reduce((sum, p) => sum + p.pricePerUnit, 0) / providers.length;
    negotiation.savings = ((targetPrice - negotiation.bestPrice) / targetPrice) * 100;
    negotiation.status = 'completed';
    negotiation.completedAt = new Date();

    console.log(`🎯 Mejor precio encontrado: S/${negotiation.bestPrice} (ahorro: ${negotiation.savings.toFixed(1)}%)`);
  }

  /**
   * Obtiene el resultado de una negociación
   */
  getNegotiation(negotiationId: string): AINegotiation | undefined {
    // En implementación real, consultaría la BD
    // Por ahora retornamos simulado
    return undefined;
  }

  /**
   * Inicia proceso completo: negociación + votación de ubicación + votación de proveedor
   */
  async initiateFullProcess(campaignId: string): Promise<{
    negotiation: AINegotiation;
    locations: any[];
  }> {
    console.log(`🚀 Iniciando proceso completo para campaña ${campaignId}`);
    
    // Paso 1: Negociar con proveedores
    const negotiation = await this.startNegotiation(campaignId);
    
    // Paso 2: Generar opciones de centros de acopio basados en la ubicación de proveedores
    const locations = this.generatePickupLocations(negotiation.quotations);
    
    return {
      negotiation,
      locations,
    };
  }

  /**
   * Genera ubicaciones de centros de acopio basadas en proveedores
   */
  private generatePickupLocations(providers: Provider[]): any[] {
    const districts = ['San Juan de Lurigancho', 'Ate', 'Santa Anita', 'Comas', 'Los Olivos'];
    const coordinatorNames = ['Pedro García', 'Rosa Mendoza', 'Carlos Quispe', 'Ana Torres', 'Luis Ramírez'];
    
    return districts.slice(0, 3).map((district, index) => ({
      id: uuidv4(),
      name: `Almacén ${coordinatorNames[index].split(' ')[0]} - ${district.split(' ').map(w => w[0]).join('')}`,
      address: `Av. Principal ${1000 + index * 234}, ${district}`,
      district,
      coordinatorName: coordinatorNames[index],
      coordinatorPhone: `+5191234${5678 + index}`,
      capacity: 150 + Math.floor(Math.random() * 100),
      distance: `${(2 + Math.random() * 5).toFixed(1)}km`,
      votes: 0,
      votingPower: 0,
      coordinates: {
        lat: -12.0000 + (Math.random() - 0.5) * 0.1,
        lng: -77.0000 + (Math.random() - 0.5) * 0.1,
      },
    }));
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default new AINegotiationService();

