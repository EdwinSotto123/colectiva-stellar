import { useState, useEffect } from "react";
import {
  TrendingDown,
  ShoppingCart,
  Calendar,
  Star,
  Plus,
  Bell,
  Settings,
  Sparkles,
  TrendingUp,
  Award,
  Wifi,
  WifiOff,
} from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { CampaignCard } from "@/components/CampaignCard";
import { LiveActivity } from "@/components/LiveActivity";
import { QuickStats } from "@/components/QuickStats";
import { TrustBadges } from "@/components/TrustBadges";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useCampaigns } from "@/hooks/useCampaigns";
import { useWallet, useCurrentUser } from "@/hooks/useWallet";
import { checkBackendHealth } from "@/lib/blockchain";
import { toast } from "sonner";

const Dashboard = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<"all" | "nearby" | "ending" | "my-campaigns">("all");
  const [backendOnline, setBackendOnline] = useState(false);
  const { userId } = useCurrentUser();
  
  // Obtener campañas del backend
  const { campaigns: allCampaigns, loading, refresh } = useCampaigns();
  
  // Verificar estado del backend
  useEffect(() => {
    const checkHealth = async () => {
      const isOnline = await checkBackendHealth();
      setBackendOnline(isOnline);
      if (!isOnline) {
        toast.error('⚠️ Backend no disponible. Usando datos de ejemplo.', { id: 'backend-status' });
      } else {
        toast.success('✅ Conectado al backend', { id: 'backend-status', duration: 2000 });
      }
    };
    checkHealth();
  }, []);

  // Campañas de fallback si el backend no está disponible
  const fallbackCampaigns = [
    {
      id: "1",
      product: "Arroz Paisana 50kg",
      category: "Alimentos",
      imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop",
      current: 38,
      total: 50,
      priceTarget: 83,
      priceRetail: 120,
      distance: "3.2km",
      daysLeft: 4,
      status: "active",
      statusLabel: "Activa",
      statusColor: "bg-blue-500",
      isParticipating: false
    },
    {
      id: "2",
      product: "Azúcar Cartavio 50kg",
      category: "Alimentos",
      imageUrl: "https://images.unsplash.com/photo-1606302960394-05ebeddbd7d4?w=400&h=400&fit=crop",
      current: 50,
      total: 50,
      priceTarget: 75,
      priceRetail: 105,
      distance: "5.1km",
      daysLeft: 0,
      status: "voting-location",
      statusLabel: "📍 Votar Centro",
      statusColor: "bg-blue-500",
      isParticipating: true
    },
    {
      id: "3",
      product: "Aceite Primor 1L x24",
      category: "Alimentos",
      imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop",
      current: 50,
      total: 50,
      priceTarget: 92,
      priceRetail: 135,
      distance: "2.8km",
      daysLeft: 0,
      status: "voting-provider",
      statusLabel: "🗳️ Votar Proveedor",
      statusColor: "bg-purple-500",
      isParticipating: true
    },
    {
      id: "4",
      product: "Papel Higiénico Elite x48",
      category: "Cuidado Personal",
      imageUrl: "https://images.unsplash.com/photo-1584556326561-c8c6d58c3df4?w=400&h=400&fit=crop",
      current: 50,
      total: 50,
      priceTarget: 115,
      priceRetail: 145,
      distance: "4.2km",
      daysLeft: 0,
      status: "delivery",
      statusLabel: "📦 Listo",
      statusColor: "bg-emerald-500",
      isParticipating: true
    },
    {
      id: "5",
      product: "Fideos Don Vittorio x24",
      category: "Alimentos",
      imageUrl: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop",
      current: 45,
      total: 50,
      priceTarget: 68,
      priceRetail: 95,
      distance: "1.8km",
      daysLeft: 5,
      status: "active",
      statusLabel: "Activa",
      statusColor: "bg-blue-500",
      isParticipating: true
    },
    {
      id: "6",
      product: "Detergente Ariel 5kg x12",
      category: "Limpieza",
      imageUrl: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&h=400&fit=crop",
      current: 32,
      total: 40,
      priceTarget: 58,
      priceRetail: 85,
      distance: "4.2km",
      daysLeft: 3,
      status: "active",
      statusLabel: "Activa",
      statusColor: "bg-blue-500",
      isParticipating: false
    },
    {
      id: "7",
      product: "Cuadernos Gloria x100",
      category: "Útiles Escolares",
      imageUrl: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=400&h=400&fit=crop",
      current: 50,
      total: 50,
      priceTarget: 45,
      priceRetail: 62,
      distance: "2.1km",
      daysLeft: 0,
      status: "completed",
      statusLabel: "✅ Completada",
      statusColor: "bg-gray-500",
      isParticipating: true
    },
    {
      id: "8",
      product: "Cemento Portland x42.5kg x20",
      category: "Construcción",
      imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=400&fit=crop",
      current: 28,
      total: 40,
      priceTarget: 18,
      priceRetail: 24,
      distance: "6.5km",
      daysLeft: 6,
      status: "active",
      statusLabel: "Activa",
      statusColor: "bg-blue-500",
      isParticipating: false
    },
    {
      id: "9",
      product: "Polos Algodón x100 unidades",
      category: "Textil",
      imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
      current: 35,
      total: 50,
      priceTarget: 8,
      priceRetail: 15,
      distance: "4.8km",
      daysLeft: 2,
      status: "active",
      statusLabel: "Activa",
      statusColor: "bg-blue-500",
      isParticipating: false
    },
    {
      id: "10",
      product: "Baterías AA Duracell x200",
      category: "Electrónica",
      imageUrl: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=400&fit=crop",
      current: 42,
      total: 50,
      priceTarget: 0.5,
      priceRetail: 1.2,
      distance: "3.9km",
      daysLeft: 3,
      status: "active",
      statusLabel: "Activa",
      statusColor: "bg-blue-500",
      isParticipating: false
    },
  ];

  // Usar campañas del backend si está disponible, sino usar fallback
  const campaigns = backendOnline && allCampaigns.length > 0 ? allCampaigns : fallbackCampaigns;

  const filteredCampaigns = campaigns.filter(campaign => {
    if (filter === "my-campaigns") return campaign.isParticipating;
    if (filter === "ending") return campaign.daysLeft > 0 && campaign.daysLeft <= 3;
    if (filter === "nearby") return parseFloat(campaign.distance) <= 3;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-lg border-b sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl gradient-tech flex items-center justify-center">
                  <span className="text-white font-bold text-xl">C</span>
                </div>
                <h1 className="text-2xl font-bold text-primary">Colectiva</h1>
              </div>
              <nav className="hidden md:flex gap-6">
                <button className="text-foreground font-semibold border-b-2 border-primary pb-1 hover-scale">
                  Inicio
                </button>
                <button
                  className="text-muted-foreground hover:text-foreground transition-colors font-medium"
                  onClick={() => navigate("/campaigns")}
                >
                  Explorar
                </button>
                <button className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                  Mis Pedidos
                </button>
                <button className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                  Estadísticas
                </button>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              {/* Indicador de backend */}
              <Badge variant={backendOnline ? "default" : "destructive"} className="gap-2">
                {backendOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
                {backendOnline ? 'Backend Online' : 'Offline'}
              </Badge>
              
              <Button
                size="lg"
                className="hover-scale gradient-warm text-white shadow-lg"
                onClick={() => navigate("/create-campaign")}
              >
                <Plus className="h-4 w-4 mr-2" />
                Crear Campaña
              </Button>
              <Button variant="outline" size="icon" className="relative hover-scale">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className="hover-scale"
                onClick={() => navigate("/profile")}
              >
                <Settings className="h-5 w-5" />
              </Button>
              <div 
                className="flex items-center gap-3 p-2 pr-4 rounded-xl bg-gradient-card border hover-lift cursor-pointer"
                onClick={() => navigate("/profile")}
              >
                <div className="w-12 h-12 rounded-xl gradient-tech flex items-center justify-center font-bold text-white shadow-lg">
                  ML
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-semibold">María López</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    S/245 USDC
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Banner */}
        <Card className="p-8 gradient-tech text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold mb-2">¡Hola María! 👋</h2>
                <p className="text-white/90 text-lg">
                  Has ahorrado <span className="font-bold text-2xl">S/380</span> este mes
                </p>
                <div className="flex items-center gap-4 mt-4">
                  <Badge className="glass-effect text-white">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +15% vs mes anterior
                  </Badge>
                  <Badge className="glass-effect text-white">
                    <Award className="h-4 w-4 mr-1" />
                    Top 5% usuarios
                  </Badge>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="w-32 h-32 rounded-full gradient-warm flex items-center justify-center text-6xl animate-bounce-subtle">
                  💰
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <QuickStats />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              <StatCard
                title="Ahorrado Este Mes"
                value="S/380"
                icon={TrendingDown}
                subtitle="vs compra retail"
                change="+15% vs mes anterior"
                changeType="positive"
              />
              <StatCard
                title="Campañas Activas"
                value="3"
                icon={ShoppingCart}
                subtitle="participando actualmente"
              />
              <StatCard
                title="Próximo Retiro"
                value="Viernes 3pm"
                icon={Calendar}
                subtitle="Almacén Pedro - SJL"
              />
              <StatCard
                title="Reputación"
                value="98/100"
                icon={Star}
                subtitle="score de confianza"
                change="🏆 Top 5%"
                changeType="positive"
              />
            </div>

            {/* Campaigns Section */}
            <div className="space-y-6 animate-slide-up">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-primary" />
                  {filter === "my-campaigns" ? "Mis Campañas" : "Campañas Destacadas"}
                </h2>
                <div className="flex gap-2">
                  <Badge
                    variant={filter === "all" ? "default" : "outline"}
                    className="cursor-pointer hover-scale"
                    onClick={() => setFilter("all")}
                  >
                    Todas
                  </Badge>
                  <Badge
                    variant={filter === "my-campaigns" ? "default" : "outline"}
                    className="cursor-pointer hover-scale bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0"
                    onClick={() => setFilter("my-campaigns")}
                  >
                    ✨ Mis Campañas
                  </Badge>
                  <Badge
                    variant={filter === "nearby" ? "default" : "outline"}
                    className="cursor-pointer hover-scale"
                    onClick={() => setFilter("nearby")}
                  >
                    Cerca de ti
                  </Badge>
                  <Badge
                    variant={filter === "ending" ? "default" : "outline"}
                    className="cursor-pointer hover-scale"
                    onClick={() => setFilter("ending")}
                  >
                    Por acabar
                  </Badge>
                </div>
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Cargando campañas...</p>
                </div>
              ) : filteredCampaigns.length === 0 ? (
                <Card className="p-12 text-center">
                  <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-xl font-bold mb-2">No hay campañas disponibles</h3>
                  <p className="text-muted-foreground mb-4">
                    {filter === "my-campaigns" 
                      ? "Aún no te has unido a ninguna campaña" 
                      : "Sé el primero en crear una campaña"}
                  </p>
                  <Button onClick={() => navigate("/create-campaign")}>
                    <Plus className="h-4 w-4 mr-2" />
                    Crear Campaña
                  </Button>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredCampaigns.map((campaign, index) => (
                    <div
                      key={campaign.id}
                      className="animate-fade-in cursor-pointer"
                      style={{ animationDelay: `${index * 0.1}s` }}
                      onClick={() => navigate(`/campaign/${campaign.id}`)}
                    >
                      <CampaignCard
                        {...campaign}
                        onJoin={() => navigate(`/campaign/${campaign.id}`)}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <LiveActivity />

            <Card className="p-6 gradient-card">
              <h3 className="font-bold mb-4">💡 Consejo del día</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Las campañas con más de 30 participantes tienden a cerrarse 40% más rápido.
                ¡Comparte tus campañas para alcanzar la meta!
              </p>
              <Button variant="outline" className="w-full hover-scale">
                Compartir Campaña
              </Button>
            </Card>

            <Card className="p-6 bg-success/10 border-success/20">
              <div className="flex items-start gap-3">
                <Award className="h-8 w-8 text-success" />
                <div>
                  <h3 className="font-bold text-success mb-1">¡Felicitaciones!</h3>
                  <p className="text-sm text-muted-foreground">
                    Has desbloqueado el nivel "Comprador Experto". Recibe 5% extra en tu próxima campaña.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Trust Badges */}
        <TrustBadges />

        {/* Quick Actions */}
        <Card className="p-8 gradient-card">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            Acciones Rápidas
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="h-auto py-8 flex-col gap-3 hover-lift border-2"
              onClick={() => navigate("/create-campaign")}
            >
              <div className="w-16 h-16 rounded-2xl gradient-tech flex items-center justify-center shadow-lg">
                <Plus className="h-8 w-8 text-white" />
              </div>
              <div className="text-center">
                <span className="font-bold block">Crear Nueva Campaña</span>
                <span className="text-xs text-muted-foreground">Propón un producto</span>
              </div>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-8 flex-col gap-3 hover-lift border-2"
              onClick={() => navigate("/campaigns")}
            >
              <div className="w-16 h-16 rounded-2xl gradient-warm flex items-center justify-center shadow-lg">
                <ShoppingCart className="h-8 w-8 text-white" />
              </div>
              <div className="text-center">
                <span className="font-bold block">Explorar Productos</span>
                <span className="text-xs text-muted-foreground">Ver campañas activas</span>
              </div>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-8 flex-col gap-3 hover-lift border-2"
            >
              <div className="w-16 h-16 rounded-2xl bg-success/20 flex items-center justify-center shadow-lg">
                <Star className="h-8 w-8 text-success" />
              </div>
              <div className="text-center">
                <span className="font-bold block">Ver Mi Historial</span>
                <span className="text-xs text-muted-foreground">Pedidos y ahorros</span>
              </div>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
