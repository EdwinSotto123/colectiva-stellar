import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { HeroIllustration } from "@/components/HeroIllustration";
import { TrustBadges } from "@/components/TrustBadges";
import {
  ShoppingCart,
  Users,
  Bot,
  Package,
  TrendingDown,
  Shield,
  ArrowRight,
  Check,
  Star,
  Sparkles,
  Zap,
  Award,
  Clock,
  Vote,
  Truck,
  QrCode,
  Target,
  DollarSign,
  Handshake,
  Building2,
  MapPin,
  Calendar,
  BarChart3,
  Lock,
  RefreshCw,
  MessageSquare,
  CheckCircle2,
  TrendingUp,
  Wallet,
  Home,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA3IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        </div>
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-pink-500/30 to-orange-500/30 rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-gradient-to-br from-emerald-400/20 to-teal-500/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }}></div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8 animate-fade-in">
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-white/20 backdrop-blur-md border border-white/30 text-white text-base px-5 py-2 hover-scale shadow-lg">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Plataforma DAO en Perú
                </Badge>
                <Badge className="bg-gradient-to-r from-orange-500 to-pink-500 text-white text-base px-5 py-2 hover-scale shadow-lg border-0">
                  <Zap className="h-4 w-4 mr-2" />
                  IA + Blockchain
                </Badge>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Del retail al mayorista:
                <span className="block mt-3 bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-400 bg-clip-text text-transparent">
                  Compramos juntos, ahorramos todos
                </span>
              </h1>

              <p className="text-xl lg:text-2xl text-white/95 leading-relaxed font-medium">
                Democratizamos el acceso a precios mayoristas para pequeños comerciantes
                en Perú usando <span className="font-bold text-yellow-300">blockchain</span> e{" "}
                <span className="font-bold text-cyan-300">inteligencia artificial</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white hover-scale text-lg px-10 py-7 shadow-2xl border-0 font-bold"
                  onClick={() => navigate("/dashboard")}
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Comenzar Gratis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-md text-white hover:bg-white/20 text-lg px-10 py-7 border-2 border-white/40 font-semibold"
                >
                  Ver Demo en Vivo
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-8">
                {[
                  { value: "500+", label: "Bodegueros Activos", icon: Users, color: "from-blue-400 to-cyan-400" },
                  { value: "S/190K", label: "Ahorrados", icon: TrendingDown, color: "from-emerald-400 to-teal-400" },
                  { value: "95%", label: "Satisfacción", icon: Award, color: "from-yellow-400 to-orange-400" },
                ].map((stat, index) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover-lift animate-fade-in shadow-lg"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-white/80 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:block animate-slide-left">
              <HeroIllustration />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle">
          <div className="w-6 h-10 border-2 border-white/60 rounded-full flex items-start justify-center p-2 bg-white/10 backdrop-blur-sm">
            <div className="w-1.5 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Problem vs Solution - Enhanced */}
      <section className="grid lg:grid-cols-2 min-h-[700px]">
        {/* El Problema */}
        <div className="bg-gradient-to-br from-slate-900 via-red-950 to-slate-900 text-white p-12 lg:p-16 space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 right-10 w-60 h-60 bg-red-500 rounded-full blur-3xl animate-pulse-glow"></div>
            <div className="absolute bottom-10 left-10 w-40 h-40 bg-orange-600 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-16 h-16 bg-red-500/20 rounded-2xl flex items-center justify-center border-2 border-red-500/40 backdrop-blur-sm">
                <Home className="h-8 w-8 text-red-400" />
              </div>
              <div>
                <div className="font-bold text-red-400 text-lg">El Problema</div>
                <div className="text-white/60">Bodega pequeña</div>
              </div>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">María en su bodega</h2>
            <p className="text-white/90 mb-8 text-lg font-medium">
              San Juan de Lurigancho - Sin poder de negociación
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Paga 30-40% más que el precio mayorista",
                "Sin poder de negociación individual",
                "Riesgo de fraude en compras informales",
                "Estantes medio vacíos por falta de capital",
                "Pierde 3+ horas/semana buscando proveedores",
              ].map((item, index) => (
                <li key={item} className="flex items-start gap-3 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-red-400 text-lg font-bold">✕</span>
                  </div>
                  <span className="text-white/90 text-lg">{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-2xl p-6 backdrop-blur-sm border-2 border-red-500/20 shadow-2xl">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                <div className="text-sm text-red-300 font-semibold">Precio Retail</div>
              </div>
              <div className="text-6xl font-bold text-red-400 mb-2">S/120</div>
              <div className="text-white/80 text-lg mb-4">por saco de arroz</div>
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-white/60">Margen de ganancia</div>
                    <div className="text-3xl font-bold text-white/90">Solo 15%</div>
                  </div>
                  <div className="text-5xl opacity-20">😟</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* La Solución */}
        <div className="bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 p-12 lg:p-16 space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-10 w-60 h-60 bg-yellow-300 rounded-full blur-3xl animate-pulse-glow"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-400 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }}></div>
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-16 h-16 bg-white/30 rounded-2xl flex items-center justify-center border-2 border-white/50 backdrop-blur-sm shadow-lg">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <div>
                <div className="font-bold text-white text-lg">La Solución</div>
                <div className="text-white/80">Almacén mayorista</div>
              </div>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">Con Colectiva</h2>
            <p className="text-white/95 mb-8 text-lg font-semibold">
              Compra grupal con poder de negociación y tecnología blockchain
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Acceso directo a precios mayoristas",
                "IA negocia con múltiples proveedores",
                "Smart contracts protegen tu inversión",
                "Retiro cómodo en tu zona (max 3km)",
                "Solo 20 minutos/semana desde tu móvil",
              ].map((item, index) => (
                <li key={item} className="flex items-start gap-3 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="w-7 h-7 rounded-full bg-white/30 flex items-center justify-center flex-shrink-0 mt-0.5 backdrop-blur-sm">
                    <Check className="h-5 w-5 text-white font-bold" />
                  </div>
                  <span className="text-white text-lg font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-white rounded-2xl p-6 shadow-2xl border-2 border-white/50">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <div className="text-sm text-emerald-700 font-bold">Precio Mayorista</div>
              </div>
              <div className="flex items-end gap-4 mb-3">
                <div className="text-6xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">S/82</div>
                <Badge className="bg-gradient-to-r from-orange-500 to-pink-500 text-white text-lg px-5 py-2 mb-3 font-bold shadow-lg border-0">
                  -32% ahorro
                </Badge>
              </div>
              <div className="text-gray-700 text-lg font-medium mb-5">por saco de arroz</div>

              <div className="grid grid-cols-2 gap-4 pt-5 border-t-2 border-emerald-200">
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4">
                  <div className="text-sm text-emerald-700 font-medium mb-1">Nuevo margen</div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">28%</div>
                  <div className="text-xs text-emerald-600 font-semibold">casi el doble</div>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-xl p-4">
                  <div className="text-sm text-orange-700 font-medium mb-1">Ahorro mensual</div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">S/380</div>
                  <div className="text-xs text-orange-600 font-semibold">para María</div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-emerald-700">
                <span className="text-3xl">🎉</span>
                <span className="font-bold">¡Transformación real!</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works - Timeline Journey */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <Badge className="bg-primary text-white px-4 py-2 text-base">
              <Calendar className="h-4 w-4 mr-2" />
              De principio a fin
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold">¿Cómo funciona Colectiva?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Un proceso simple y transparente de 13 días, desde crear tu campaña hasta recibir tu pedido
            </p>
          </div>

          <div className="max-w-6xl mx-auto space-y-6">
            {[
              {
                days: "Día 1-3",
                title: "Crear Campaña",
                icon: ShoppingCart,
                color: "from-purple-500 to-purple-600",
                description: "María crea su propuesta desde su celular",
                details: [
                  "Selecciona producto (ej: arroz)",
                  "Define cantidad (50 sacos)",
                  "Meta total: S/4,100",
                  "Depósito inicial en USDC: S/82"
                ],
                badge: "Inicio"
              },
              {
                days: "Día 4-6",
                title: "Sumar Comunidad",
                icon: Users,
                color: "from-blue-500 to-blue-600",
                description: "Bodegueros se unen a la campaña",
                details: [
                  "28 de 50 participantes confirmados",
                  "Progreso visible en tiempo real: 76%",
                  "Cada uno deposita S/82 en escrow",
                  "Dinero protegido por smart contract"
                ],
                badge: "En progreso"
              },
              {
                days: "Día 7",
                title: "IA Negocia",
                icon: Bot,
                color: "from-cyan-500 to-cyan-600",
                description: "Nuestra IA busca las mejores cotizaciones",
                details: [
                  "Cotiza con múltiples proveedores",
                  "Juan: S/83/saco ⭐ 92 pts",
                  "Rosa: S/87/saco ⭐ 78 pts",
                  "Carlos: S/80/saco ⭐ 85 pts"
                ],
                badge: "Automatizado"
              },
              {
                days: "Día 8",
                title: "Votación DAO",
                icon: Vote,
                color: "from-emerald-500 to-emerald-600",
                description: "La comunidad decide democráticamente",
                details: [
                  "Dashboard de votación transparente",
                  "Juan gana con 45% de los votos",
                  "Timelock de 24h activado",
                  "Todo registrado en blockchain"
                ],
                badge: "Democrático"
              },
              {
                days: "Día 9-11",
                title: "Entrega al Centro",
                icon: Truck,
                color: "from-orange-500 to-orange-600",
                description: "Proveedor entrega en centro de acopio",
                details: [
                  "Camión llega al centro local",
                  "Coordinador Pedro valida calidad",
                  "✅ Cantidad correcta verificada",
                  "✅ Fotos de calidad subidas"
                ],
                badge: "Verificación"
              },
              {
                days: "Día 12-13",
                title: "Retiro Comunitario",
                icon: QrCode,
                color: "from-pink-500 to-pink-600",
                description: "Bodegueros retiran con código QR",
                details: [
                  "Retiro con QR code individual",
                  "28/28 confirmaciones completadas",
                  "Smart contract libera pagos auto",
                  "¡Nueva campaña lista para iniciar!"
                ],
                badge: "Finalizado"
              },
            ].map((step, index) => (
              <div
                key={step.days}
                className="relative bg-white rounded-2xl shadow-lg overflow-hidden hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${step.color}"></div>

                <div className="p-8 lg:p-10">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    {/* Icon & Day */}
                    <div className={`flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                      <step.icon className="h-10 w-10 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-grow space-y-3">
                      <div className="flex items-center gap-3 flex-wrap">
                        <Badge className="bg-gray-100 text-gray-700 px-3 py-1 text-sm font-mono">
                          {step.days}
                        </Badge>
                        <Badge className={`bg-gradient-to-r ${step.color} text-white px-3 py-1`}>
                          {step.badge}
                        </Badge>
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                      <p className="text-gray-600 text-lg">{step.description}</p>

                      <ul className="grid md:grid-cols-2 gap-3 pt-2">
                        {step.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2">
                            <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Timeline Visual Indicator */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 bg-white px-6 py-4 rounded-full shadow-lg">
              <Clock className="h-6 w-6 text-primary" />
              <span className="font-semibold text-gray-900">Proceso completo: 13 días</span>
              <RefreshCw className="h-5 w-5 text-gray-400" />
              <span className="text-gray-600">Se repite cada 2 semanas</span>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 gradient-warm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-white">
              Impacto Real en Comerciantes
            </h2>
            <p className="text-xl text-white/90">
              Casos de éxito de nuestra comunidad
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "María López",
                location: "San Juan de Lurigancho",
                quote:
                  "Ahorro S/380 al mes. Ahora puedo invertir en más productos para mi bodega",
                metric: "+28% margen",
              },
              {
                name: "Roberto Díaz",
                location: "Comas",
                quote:
                  "Ya no pierdo tiempo buscando proveedores. La app hace todo por mí",
                metric: "10h/mes ahorradas",
              },
              {
                name: "Carmen Silva",
                location: "Villa El Salvador",
                quote:
                  "Confío 100% porque el dinero está protegido por contrato inteligente",
                metric: "5/5 estrellas",
              },
            ].map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="bg-white rounded-2xl p-8 shadow-lg animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-foreground mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                    {testimonial.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
                <Badge variant="success" className="mt-4">
                  {testimonial.metric}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Features */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse-glow"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500 rounded-full blur-3xl animate-pulse-glow"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <Badge className="bg-white/20 text-white px-4 py-2 text-base border border-white/30">
              <Zap className="h-4 w-4 mr-2" />
              Tecnología de vanguardia
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold">
              Construido sobre tecnología Web3
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Combinamos blockchain, inteligencia artificial y diseño centrado en el usuario
              para crear una experiencia única y segura
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {[
              {
                icon: Lock,
                title: "Smart Contracts",
                description: "Tu dinero protegido en escrow automático en Stellar",
                features: ["Pagos automáticos", "Código auditado", "Transparencia total"],
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: Bot,
                title: "IA Avanzada",
                description: "Negocia automáticamente con múltiples proveedores",
                features: ["Cotización 24/7", "Mejor precio", "Scoring inteligente"],
                color: "from-purple-500 to-pink-500"
              },
              {
                icon: Vote,
                title: "Gobernanza DAO",
                description: "Decisiones democráticas y transparentes",
                features: ["Un voto = un comerciante", "Propuestas abiertas", "On-chain"],
                color: "from-emerald-500 to-teal-500"
              },
              {
                icon: Shield,
                title: "Seguridad Total",
                description: "Protección en cada paso del proceso",
                features: ["Escrow seguro", "Verificación QR", "Reputación inmutable"],
                color: "from-orange-500 to-red-500"
              }
            ].map((feature, index) => (
              <div
                key={feature.title}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>

                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-white/70 text-sm mb-4">{feature.description}</p>

                <ul className="space-y-2">
                  {feature.features.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                      <span className="text-white/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Stats Bar */}
          <div className="mt-16 bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {[
                { value: "100%", label: "Transacciones on-chain", icon: Lock },
                { value: "<1min", label: "Tiempo de confirmación", icon: Zap },
                { value: "0%", label: "Fraudes reportados", icon: Shield },
                { value: "24/7", label: "IA trabajando", icon: Bot }
              ].map((stat) => (
                <div key={stat.label} className="space-y-2">
                  <stat.icon className="h-8 w-8 mx-auto text-white/60 mb-3" />
                  <div className="text-4xl font-bold">{stat.value}</div>
                  <div className="text-sm text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition - 3 Audiences */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <Badge className="bg-primary text-white px-4 py-2 text-base">
              <Sparkles className="h-4 w-4 mr-2" />
              Para todos en el ecosistema
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold">Beneficios para cada actor</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Colectiva crea valor para comerciantes, proveedores y coordinadores locales
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Para Comerciantes */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 lg:p-10 shadow-lg border-2 border-blue-100 hover-lift">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <ShoppingCart className="h-8 w-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-3 text-gray-900">Para Pequeños Comerciantes</h3>
              <p className="text-gray-600 mb-6">Bodegueros, minimarkets, tiendas de barrio</p>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <DollarSign className="h-5 w-5 text-blue-600" />
                    <h4 className="font-bold text-gray-900">Ahorro Real</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>25-40% descuento vs retail tradicional</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Sin intermediarios que suben precios</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Volumen = poder de negociación</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="h-5 w-5 text-blue-600" />
                    <h4 className="font-bold text-gray-900">Confianza Total</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Smart contracts eliminan fraude</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Escrow automático protege dinero</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Sistema de reputación transparente</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <h4 className="font-bold text-gray-900">Conveniencia</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>App móvil simple (cualquier smartphone)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Centro de acopio cerca (max 3km)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Horarios flexibles de retiro</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white/70 rounded-xl p-4 mt-4">
                  <div className="text-xs text-gray-600 mb-1">Impacto mensual promedio</div>
                  <div className="text-3xl font-bold text-blue-600">+S/380</div>
                  <div className="text-sm text-gray-600">en ahorro real</div>
                </div>
              </div>
            </div>

            {/* Para Proveedores */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 lg:p-10 shadow-lg border-2 border-emerald-100 hover-lift">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Building2 className="h-8 w-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-3 text-gray-900">Para Proveedores Mayoristas</h3>
              <p className="text-gray-600 mb-6">Distribuidores, importadores, fabricantes</p>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Target className="h-5 w-5 text-emerald-600" />
                    <h4 className="font-bold text-gray-900">Ventas Garantizadas</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>Pedidos consolidados grandes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>Pago inmediato en stablecoins (USDC)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>Contrato vinculante (no cancelaciones)</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingDown className="h-5 w-5 text-emerald-600" />
                    <h4 className="font-bold text-gray-900">Reducción de Costos</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>Una entrega grande vs 30 pequeñas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>Sin crédito/cobranza (pago adelantado)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>Menos marketing (la DAO trae clientes)</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <RefreshCw className="h-5 w-5 text-emerald-600" />
                    <h4 className="font-bold text-gray-900">Recurrencia</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>Campaña exitosa = clientes fieles</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>Pedidos cada 2 semanas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>Crecimiento orgánico garantizado</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white/70 rounded-xl p-4 mt-4">
                  <div className="text-xs text-gray-600 mb-1">Ventaja competitiva</div>
                  <div className="text-3xl font-bold text-emerald-600">Cero</div>
                  <div className="text-sm text-gray-600">riesgo cambiario (USDC)</div>
                </div>
              </div>
            </div>

            {/* Para Coordinadores */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-8 lg:p-10 shadow-lg border-2 border-orange-100 hover-lift">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <MapPin className="h-8 w-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-3 text-gray-900">Para Coordinadores Locales</h3>
              <p className="text-gray-600 mb-6">Líderes comunitarios, emprendedores locales</p>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Wallet className="h-5 w-5 text-orange-600" />
                    <h4 className="font-bold text-gray-900">Nuevo Ingreso</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span>2% comisión por operación</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span>Campaña S/5,000 = S/100 ganancia</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span>10 campañas/mes = S/1,000 extra</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="h-5 w-5 text-orange-600" />
                    <h4 className="font-bold text-gray-900">Bajo Riesgo</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span>No compras inventario (solo recibes)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span>Seguro automático cubre pérdidas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span>Reputación on-chain vale oro</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Handshake className="h-5 w-5 text-orange-600" />
                    <h4 className="font-bold text-gray-900">Impacto Local</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span>Ayudas a tu comunidad a prosperar</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span>Te conviertes en referente del barrio</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span>Networking valioso con comerciantes</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white/70 rounded-xl p-4 mt-4">
                  <div className="text-xs text-gray-600 mb-1">Potencial de ingresos</div>
                  <div className="text-3xl font-bold text-orange-600">S/1,000+</div>
                  <div className="text-sm text-gray-600">por mes (10 campañas)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <Badge className="bg-primary text-white px-4 py-2 text-base">
              <MessageSquare className="h-4 w-4 mr-2" />
              Preguntas frecuentes
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold">¿Tienes dudas?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Respuestas a las preguntas más comunes sobre Colectiva
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {[
              {
                question: "¿Cómo se protege mi dinero?",
                answer: "Tu dinero queda protegido en un smart contract (escrow) en la blockchain de Stellar. Solo se libera cuando confirmas que recibiste tu producto en buenas condiciones. Es imposible que alguien robe o manipule los fondos."
              },
              {
                question: "¿Necesito saber de criptomonedas?",
                answer: "No, la app es tan simple como usar cualquier app de delivery. Puedes depositar en soles y nosotros nos encargamos de la conversión a USDC. No necesitas conocimientos técnicos."
              },
              {
                question: "¿Qué pasa si no se completa la campaña?",
                answer: "Si la campaña no alcanza el mínimo de participantes en el tiempo establecido, el smart contract devuelve automáticamente el 100% de tu depósito. Sin penalidades ni trámites."
              },
              {
                question: "¿Cuánto debo invertir mínimo?",
                answer: "Depende de cada campaña, pero típicamente desde S/50 hasta S/200 por producto. Lo bueno es que puedes participar en múltiples campañas simultáneamente."
              },
              {
                question: "¿Los proveedores son confiables?",
                answer: "Nuestra IA verifica la reputación de cada proveedor usando múltiples fuentes. Además, cada proveedor debe pasar un proceso de validación y mantener un score de calidad alto para seguir en la plataforma."
              },
              {
                question: "¿Qué productos puedo comprar?",
                answer: "Productos no perecederos de alta rotación: arroz, aceite, azúcar, fideos, enlatados, productos de limpieza, etc. Estamos expandiendo el catálogo basados en las peticiones de la comunidad."
              },
              {
                question: "¿Cómo gano votando en la DAO?",
                answer: "Por cada campaña en la que participas, obtienes poder de voto. Puedes votar en decisiones importantes como: qué proveedores aceptar, nuevos productos, mejoras a la plataforma, etc. Tu voz cuenta."
              },
              {
                question: "¿Puedo ser coordinador local?",
                answer: "Sí! Si tienes un espacio para recibir productos (garage, local, etc.) y quieres generar ingresos extra (2% por operación), puedes aplicar para ser coordinador. Gana S/1,000+ al mes coordinando 10 campañas."
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-md hover-lift animate-fade-in border border-gray-100"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-bold">?</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">{faq.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">¿Tienes más preguntas?</p>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-white"
            >
              <MessageSquare className="h-5 w-5 mr-2" />
              Contáctanos por WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 gradient-tech">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8 text-white">
            <h2 className="text-4xl lg:text-5xl font-bold">
              ¿Listo para ahorrar hasta 40% en tus compras?
            </h2>
            <p className="text-xl text-white/90">
              Únete a 500+ bodegueros que ya están transformando su negocio
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <Button
                size="lg"
                className="bg-primary-orange hover:bg-primary-orange/90 text-white w-full sm:w-auto hover-scale text-lg px-8"
                onClick={() => navigate("/dashboard")}
              >
                Comenzar Gratis
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-6 pt-6 text-sm">
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5" />
                <span>Sin costo inicial</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5" />
                <span>Sin contratos</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5" />
                <span>Cancela cuando quieras</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16 border-t-4 border-primary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Columna 1: Sobre Colectiva */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold mb-4">Colectiva</h3>
              <p className="text-gray-400 leading-relaxed">
                Democratizando el acceso a precios mayoristas en Perú mediante tecnología blockchain e IA.
              </p>
              <div className="flex items-center gap-3 pt-4">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div className="text-sm">
                  <div className="font-semibold">Plataforma Segura</div>
                  <div className="text-gray-400">Smart Contracts en Stellar</div>
                </div>
              </div>
            </div>

            {/* Columna 2: Producto */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold mb-4">Producto</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                    <ArrowRight className="h-4 w-4" />
                    Cómo funciona
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                    <ArrowRight className="h-4 w-4" />
                    Campañas activas
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                    <ArrowRight className="h-4 w-4" />
                    Para proveedores
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                    <ArrowRight className="h-4 w-4" />
                    Para coordinadores
                  </a>
                </li>
              </ul>
            </div>

            {/* Columna 3: Comunidad */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold mb-4">Comunidad</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                    <ArrowRight className="h-4 w-4" />
                    Casos de éxito
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                    <ArrowRight className="h-4 w-4" />
                    Centro de ayuda
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                    <ArrowRight className="h-4 w-4" />
                    Gobernanza DAO
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                    <ArrowRight className="h-4 w-4" />
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            {/* Columna 4: Legal & Tech */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold mb-4">Tecnología</h4>
              <div className="space-y-3">
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Lock className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold">Blockchain</span>
                  </div>
                  <p className="text-xs text-gray-400">Powered by Stellar</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Bot className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold">IA</span>
                  </div>
                  <p className="text-xs text-gray-400">Negociación automática</p>
                </div>
              </div>
            </div>
          </div>

          {/* Separador */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-400 text-sm">
                © 2025 Colectiva. Todos los derechos reservados.
              </div>

              <div className="flex items-center gap-6">
                <Badge className="bg-emerald-500/20 text-emerald-400 px-3 py-1 border border-emerald-500/30">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
                  500+ Bodegueros Activos
                </Badge>
                <Badge className="bg-blue-500/20 text-blue-400 px-3 py-1 border border-blue-500/30">
                  <BarChart3 className="h-3 w-3 mr-2" />
                  S/190K Ahorrados
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
