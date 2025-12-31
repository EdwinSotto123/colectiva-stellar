// Página de detalle de campaña con integración al backend
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Calendar, DollarSign, TrendingDown, MapPin, Vote, Truck, CheckCircle2, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useCampaign } from '@/hooks/useCampaigns';
import { useJoinCampaign, useVote } from '@/hooks/useCampaigns';
import { useCurrentUser } from '@/hooks/useWallet';
import { toast } from 'sonner';

const CampaignDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { userId } = useCurrentUser();
  const { campaign, loading, refresh } = useCampaign(id || '');
  const { joinCampaign, loading: joining } = useJoinCampaign();
  const { voteForLocation, voteForProvider, loading: voting } = useVote();
  const [quantity, setQuantity] = useState(2);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando campaña...</p>
        </div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <Card className="p-12 text-center max-w-md">
          <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h2 className="text-2xl font-bold mb-2">Campaña no encontrada</h2>
          <p className="text-muted-foreground mb-4">
            Esta campaña no existe o fue eliminada
          </p>
          <Button onClick={() => navigate('/dashboard')}>
            Volver al Dashboard
          </Button>
        </Card>
      </div>
    );
  }

  const handleJoin = async () => {
    try {
      await joinCampaign(campaign.id, userId, quantity);
      refresh();
    } catch (error) {
      console.error(error);
    }
  };

  const handleVoteLocation = async (locationId: string) => {
    try {
      await voteForLocation(campaign.id, userId, locationId);
      refresh();
    } catch (error) {
      console.error(error);
    }
  };

  const handleVoteProvider = async (providerId: string) => {
    try {
      await voteForProvider(campaign.id, userId, providerId);
      refresh();
    } catch (error) {
      console.error(error);
    }
  };

  const progress = (campaign.currentParticipants / campaign.maxParticipants) * 100;
  const savings = Math.round(((campaign.priceRetail - campaign.targetPrice) / campaign.priceRetail) * 100);

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Hero */}
        <Card className="p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8">
            <img
              src={campaign.imageUrl}
              alt={campaign.productName}
              className="w-full md:w-64 h-64 object-cover rounded-xl"
            />
            <div className="flex-1">
              <Badge className={`mb-4 ${campaign.statusColor}`}>
                {campaign.statusLabel || campaign.status}
              </Badge>
              <h1 className="text-4xl font-bold mb-4">{campaign.productName}</h1>
              <p className="text-muted-foreground mb-6">{campaign.description}</p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">Precio Objetivo</div>
                  <div className="text-2xl font-bold text-primary">S/{campaign.targetPrice}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Ahorro</div>
                  <div className="text-2xl font-bold text-green-600">-{savings}%</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Participantes</div>
                  <div className="text-2xl font-bold">{campaign.currentParticipants}/{campaign.maxParticipants}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Días Restantes</div>
                  <div className="text-2xl font-bold">{campaign.daysLeft || 0}</div>
                </div>
              </div>

              {/* Progress */}
              <div className="mt-6">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Progreso</span>
                  <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-3" />
              </div>
            </div>
          </div>
        </Card>

        {/* Join Campaign */}
        {campaign.status === 'active' && (
          <Card className="p-6 mb-8">
            <h3 className="text-xl font-bold mb-4">Únete a esta campaña</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-2">
                  ¿Cuántos quieres?
                </label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  min="1"
                  max="10"
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground">Total a pagar</div>
                <div className="text-3xl font-bold text-primary">
                  S/{(quantity * campaign.targetPrice).toLocaleString()}
                </div>
              </div>
            </div>
            <Button
              onClick={handleJoin}
              disabled={joining}
              className="w-full mt-4 gradient-warm text-white hover-scale"
              size="lg"
            >
              {joining ? 'Uniéndose...' : 'Unirme y Depositar'}
            </Button>
          </Card>
        )}

        {/* Voting - Location */}
        {campaign.status === 'voting-location' && campaign.locationVote && (
          <Card className="p-6 mb-8">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Vota por el Centro de Acopio
            </h3>
            <div className="space-y-4">
              {campaign.locationVote.locations.map((location: any) => (
                <Card key={location.id} className="p-4 hover-lift cursor-pointer">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-bold">{location.name}</div>
                      <div className="text-sm text-muted-foreground">{location.address}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Coordinador: {location.coordinatorName}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{location.votes} votos</div>
                      <Button
                        size="sm"
                        onClick={() => handleVoteLocation(location.id)}
                        disabled={voting}
                        className="mt-2"
                      >
                        <Vote className="h-4 w-4 mr-1" />
                        Votar
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        )}

        {/* Voting - Provider */}
        {campaign.status === 'voting-provider' && campaign.providerVote && (
          <Card className="p-6 mb-8">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Truck className="h-5 w-5" />
              Vota por el Proveedor
            </h3>
            <div className="space-y-4">
              {campaign.providerVote.providers.map((provider: any) => (
                <Card key={provider.id} className="p-4 hover-lift">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-bold">{provider.name}</div>
                      <div className="text-sm text-muted-foreground">{provider.company}</div>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline">Score: {provider.score}</Badge>
                        <Badge variant="outline">{provider.deliveryTime}</Badge>
                        {provider.aiRecommendation && (
                          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                            🤖 Recomendado por IA
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">S/{provider.pricePerUnit}</div>
                      <div className="text-sm text-muted-foreground">{provider.votes} votos</div>
                      <Button
                        size="sm"
                        onClick={() => handleVoteProvider(provider.id)}
                        disabled={voting}
                        className="mt-2"
                      >
                        <Vote className="h-4 w-4 mr-1" />
                        Votar
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        )}

        {/* Ready for pickup */}
        {(campaign.status === 'ready-pickup' || campaign.status === 'completed') && (
          <Card className="p-6 mb-8 bg-green-50 border-green-200">
            <div className="flex items-center gap-4">
              <CheckCircle2 className="h-12 w-12 text-green-600" />
              <div className="flex-1">
                <h3 className="text-xl font-bold text-green-900">¡Listo para retiro!</h3>
                <p className="text-green-700">
                  Tu pedido está disponible en {campaign.selectedLocation?.name}
                </p>
              </div>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                Ver mi QR Code
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default CampaignDetail;
