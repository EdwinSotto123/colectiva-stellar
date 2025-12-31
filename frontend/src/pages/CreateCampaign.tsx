import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Search, Package, Sparkles, Calendar, Users, DollarSign, CheckCircle2, Info, Wallet, ShoppingBag, Clock, ShoppingCart, Minus, Plus, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { useCreateCampaign } from "@/hooks/useCampaigns";
import { useCurrentUser } from "@/hooks/useWallet";

const CreateCampaign = () => {
  const navigate = useNavigate();
  const { userId } = useCurrentUser();
  const { createCampaign, loading: creating } = useCreateCampaign();

  const [step, setStep] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [selectedProductData, setSelectedProductData] = useState<any>(null);
  const [formData, setFormData] = useState({
    productName: "",
    myQuantity: 2, // Cuántos quiero YO
    targetPrice: 82,
    deadline: 7,
    minParticipants: 30,
    maxParticipants: 50,
    description: "",
  });

  const categories = [
    { name: "Abarrotes", icon: "🌾", color: "from-yellow-500 to-orange-500", items: 156 },
    { name: "Bebidas", icon: "🍹", color: "from-blue-500 to-cyan-500", items: 89 },
    { name: "Limpieza", icon: "🧹", color: "from-green-500 to-emerald-500", items: 67 },
    { name: "Snacks", icon: "🍫", color: "from-pink-500 to-rose-500", items: 124 },
  ];

  const popularProducts = [
    {
      name: "Arroz Paisana 50kg",
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop",
      popular: true,
      avgPrice: 83,
      savings: 32,
      category: "Abarrotes"
    },
    {
      name: "Azúcar Cartavio 50kg",
      image: "https://images.unsplash.com/photo-1606302960394-05ebeddbd7d4?w=200&h=200&fit=crop",
      popular: true,
      avgPrice: 75,
      savings: 28,
      category: "Abarrotes"
    },
    {
      name: "Aceite Primor 1L x24",
      image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&h=200&fit=crop",
      popular: true,
      avgPrice: 92,
      savings: 35,
      category: "Abarrotes"
    },
    {
      name: "Fideos Don Vittorio x24",
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=200&h=200&fit=crop",
      popular: false,
      avgPrice: 68,
      savings: 25,
      category: "Abarrotes"
    },
    {
      name: "Leche Gloria Caja x24",
      image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&h=200&fit=crop",
      popular: true,
      avgPrice: 115,
      savings: 30,
      category: "Bebidas"
    },
    {
      name: "Detergente Ariel 5kg",
      image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=200&h=200&fit=crop",
      popular: false,
      avgPrice: 45,
      savings: 22,
      category: "Limpieza"
    },
  ];

  const progressPercentage = (step / 4) * 100;

  const handleCreateCampaign = async () => {
    try {
      toast.loading("Creando campaña en blockchain...", { id: 'create-campaign' });

      // Simular deploy de smart contracts
      await new Promise(resolve => setTimeout(resolve, 2000));

      const campaignData = {
        productName: selectedProduct,
        category: selectedProductData?.category || "Abarrotes",
        imageUrl: selectedProductData?.image || "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop",
        creatorId: userId,
        creatorQuantity: formData.myQuantity,
        targetPrice: formData.targetPrice,
        priceRetail: Math.round(formData.targetPrice * 1.45), // 45% más para retail
        minParticipants: formData.minParticipants,
        maxParticipants: formData.maxParticipants,
        deadlineDays: formData.deadline,
        description: formData.description,
      };

      const result = await createCampaign(campaignData);

      toast.success("¡Campaña creada exitosamente! 🎉", {
        id: 'create-campaign',
        description: "Tu campaña está activa. Smart contract deployado en Stellar."
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (error) {
      console.error('Error creating campaign:', error);
      toast.error("Error al crear campaña", { id: 'create-campaign' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Button>
            <h1 className="text-xl font-bold text-primary">Crear Campaña</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Progress Bar */}
        <div className="mb-8 animate-fade-in">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium">Paso {step} de 4</span>
            <span className="text-sm text-muted-foreground">{progressPercentage}%</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        {/* Step 1: Select Product */}
        {step === 1 && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-semibold mb-4">
                <ShoppingBag className="h-4 w-4" />
                Paso 1: Selecciona tu producto
              </div>
              <h2 className="text-4xl font-bold">¿Qué producto necesitas?</h2>
              <p className="text-muted-foreground text-lg">
                Busca o selecciona de nuestras categorías más populares
              </p>
            </div>

            {/* Search */}
            <Card className="p-4 shadow-lg">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Buscar: Ej: Arroz, azúcar, aceite, detergente..."
                  className="w-full pl-12 pr-4 py-4 bg-background border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
                />
              </div>
            </Card>

            {/* Categories */}
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                Categorías
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {categories.map((category, index) => (
                  <Card
                    key={category.name}
                    className="p-6 cursor-pointer hover-lift border-2 hover:border-primary transition-all animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center text-4xl mb-3 mx-auto shadow-lg`}>
                      {category.icon}
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-lg">{category.name}</div>
                      <div className="text-sm text-muted-foreground">{category.items} productos</div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Popular Products */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-orange-500" />
                  Productos Populares
                </h3>
                <Badge className="bg-gradient-to-r from-orange-500 to-pink-500 text-white">
                  Más pedidos esta semana
                </Badge>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {popularProducts.map((product, index) => (
                  <Card
                    key={product.name}
                    className={`p-4 cursor-pointer hover-lift transition-all animate-fade-in ${selectedProduct === product.name ? "ring-4 ring-primary shadow-2xl scale-105" : "hover:shadow-xl"
                      }`}
                    style={{ animationDelay: `${index * 0.05}s` }}
                    onClick={() => {
                      setSelectedProduct(product.name);
                      setSelectedProductData(product);
                      setFormData({ ...formData, productName: product.name, targetPrice: product.avgPrice });
                    }}
                  >
                    <div className="relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-40 object-cover rounded-xl mb-3"
                      />
                      {product.popular && (
                        <div className="absolute top-2 right-2">
                          <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs shadow-lg">
                            🔥 Popular
                          </Badge>
                        </div>
                      )}
                      {selectedProduct === product.name && (
                        <div className="absolute top-2 left-2">
                          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
                            <CheckCircle2 className="h-5 w-5 text-white" />
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <div className="font-bold text-sm">{product.name}</div>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">
                          {product.category}
                        </Badge>
                        <div className="text-right">
                          <div className="text-xs text-muted-foreground">Ahorro prom.</div>
                          <div className="font-bold text-emerald-600">-{product.savings}%</div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center pt-4">
              <Button variant="ghost" onClick={() => navigate("/dashboard")} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Cancelar
              </Button>
              <Button
                size="lg"
                onClick={() => setStep(2)}
                disabled={!selectedProduct}
                className="hover-scale bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8"
              >
                Continuar
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Details */}
        {step === 2 && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-sm font-semibold mb-4">
                <ShoppingBag className="h-4 w-4" />
                Paso 2: ¿Cuánto necesitas?
              </div>
              <h2 className="text-4xl font-bold">Define tu pedido y precio</h2>
              <p className="text-muted-foreground text-lg">
                Indica cuántos necesitas tú y el precio objetivo para la IA
              </p>
            </div>

            <Card className="p-8 shadow-lg">
              <div className="space-y-6">
                {/* Producto seleccionado */}
                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-3xl shadow-lg">
                    🌾
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 font-medium">Producto seleccionado</div>
                    <div className="text-xl font-bold">{selectedProduct}</div>
                  </div>
                </div>

                {/* Mi Cantidad */}
                <div>
                  <label className="block text-sm font-bold mb-3">
                    <ShoppingCart className="h-4 w-4 inline mr-2" />
                    ¿Cuántos sacos necesitas TÚ?
                  </label>
                  <div className="flex items-center gap-6">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-14 w-14"
                      onClick={() => setFormData({ ...formData, myQuantity: Math.max(1, formData.myQuantity - 1) })}
                    >
                      <Minus className="h-6 w-6" />
                    </Button>
                    <div className="flex-1 text-center">
                      <div className="text-6xl font-bold text-blue-600">{formData.myQuantity}</div>
                      <div className="text-sm text-muted-foreground mt-2">sacos para mi bodega</div>
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-14 w-14"
                      onClick={() => setFormData({ ...formData, myQuantity: formData.myQuantity + 1 })}
                    >
                      <Plus className="h-6 w-6" />
                    </Button>
                  </div>
                  <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
                    <div className="text-xs text-blue-700 flex items-start gap-2">
                      <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      <span>Esta es tu cantidad personal. Otros bodegueros se sumarán con sus propias cantidades.</span>
                    </div>
                  </div>

                  {/* Tu inversión */}
                  <div className="mt-4 p-5 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl border-2 border-blue-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-blue-700 font-medium mb-1">Tu inversión inicial</div>
                        <div className="text-xs text-blue-600">Se depositará al publicar la campaña</div>
                      </div>
                      <div className="text-4xl font-bold text-blue-700">
                        S/{(formData.myQuantity * formData.targetPrice).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Precio Objetivo */}
                <div>
                  <label className="block text-sm font-bold mb-3">
                    <DollarSign className="h-4 w-4 inline mr-2" />
                    Precio Objetivo (por saco)
                  </label>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold">S/</span>
                    <input
                      type="number"
                      value={formData.targetPrice}
                      onChange={(e) => setFormData({ ...formData, targetPrice: parseInt(e.target.value) })}
                      className="flex-1 px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-lg font-bold"
                      min="1"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                    <div>
                      <div className="text-xs text-emerald-700 font-medium">Ahorro estimado vs retail</div>
                      <div className="text-2xl font-bold text-emerald-600">32%</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-600">Precio retail típico</div>
                      <div className="text-lg line-through text-gray-500">S/120</div>
                    </div>
                  </div>
                  <div className="mt-2 p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="text-xs text-purple-700 flex items-start gap-2">
                      <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      <span>La IA usará este precio como referencia para negociar con múltiples proveedores y conseguir el mejor precio mayorista.</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <div className="flex justify-between items-center pt-4">
              <Button variant="outline" onClick={() => setStep(1)} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Atrás
              </Button>
              <Button
                size="lg"
                onClick={() => setStep(3)}
                className="hover-scale bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8"
              >
                Continuar
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Timeline */}
        {step === 3 && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full text-sm font-semibold mb-4">
                <Calendar className="h-4 w-4" />
                Paso 3: Configuración de la campaña
              </div>
              <h2 className="text-4xl font-bold">Plazo y participantes</h2>
              <p className="text-muted-foreground text-lg">
                Define cuánto tiempo y cuántas personas necesitas para activar la campaña
              </p>
            </div>

            <Card className="p-8 shadow-lg">
              <div className="space-y-8">
                {/* Plazo */}
                <div>
                  <label className="block text-sm font-bold mb-4">
                    <Clock className="h-4 w-4 inline mr-2" />
                    Plazo para alcanzar la meta
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { days: 5, label: "5 días", desc: "Rápido" },
                      { days: 7, label: "7 días", desc: "Recomendado", recommended: true },
                      { days: 10, label: "10 días", desc: "Flexible" }
                    ].map((option) => (
                      <Card
                        key={option.days}
                        className={`p-6 cursor-pointer hover-lift text-center transition-all ${formData.deadline === option.days ? "ring-4 ring-emerald-500 shadow-xl" : ""
                          }`}
                        onClick={() => setFormData({ ...formData, deadline: option.days })}
                      >
                        {option.recommended && (
                          <Badge className="mb-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs">
                            ⭐ Recomendado
                          </Badge>
                        )}
                        <div className="text-3xl font-bold text-emerald-600">{option.label}</div>
                        <div className="text-sm text-muted-foreground mt-1">{option.desc}</div>
                      </Card>
                    ))}
                  </div>
                  <div className="mt-3 p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                    <div className="text-sm text-emerald-700">
                      📅 Tu campaña estará activa hasta el <span className="font-bold">
                        {new Date(Date.now() + formData.deadline * 24 * 60 * 60 * 1000).toLocaleDateString('es-ES', {
                          weekday: 'long',
                          day: 'numeric',
                          month: 'long'
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Participantes */}
                <div>
                  <label className="block text-sm font-bold mb-4">
                    <Users className="h-4 w-4 inline mr-2" />
                    Rango de participantes
                  </label>

                  {/* Mínimo */}
                  <div className="mb-4">
                    <div className="text-sm font-medium mb-2 text-gray-700">Mínimo de bodegueros</div>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min="10"
                        max="30"
                        step="5"
                        value={formData.minParticipants}
                        onChange={(e) => setFormData({ ...formData, minParticipants: parseInt(e.target.value) })}
                        className="flex-1 h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="text-4xl font-bold text-emerald-600 w-20 text-center">
                        {formData.minParticipants}
                      </div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                      <span>10</span>
                      <span>20</span>
                      <span>30</span>
                    </div>
                  </div>

                  {/* Máximo */}
                  <div className="mb-4">
                    <div className="text-sm font-medium mb-2 text-gray-700">Máximo de bodegueros</div>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min="30"
                        max="100"
                        step="10"
                        value={formData.maxParticipants}
                        onChange={(e) => setFormData({ ...formData, maxParticipants: parseInt(e.target.value) })}
                        className="flex-1 h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="text-4xl font-bold text-blue-600 w-20 text-center">
                        {formData.maxParticipants}
                      </div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                      <span>30</span>
                      <span>65</span>
                      <span>100</span>
                    </div>
                  </div>

                  <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
                    <div className="text-xs text-blue-700 flex items-start gap-2">
                      <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold mb-1">¿Cómo funciona?</div>
                        <ul className="space-y-1">
                          <li>• Si no se alcanza el <span className="font-bold">mínimo ({formData.minParticipants})</span>, la campaña se cancela y el dinero se devuelve automáticamente</li>
                          <li>• Al llegar al <span className="font-bold">máximo ({formData.maxParticipants})</span>, la campaña se cierra y pasa a negociación</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Descripción opcional */}
                <div>
                  <label className="block text-sm font-bold mb-3">
                    <FileText className="h-4 w-4 inline mr-2" />
                    Descripción (opcional)
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Ejemplo: Necesito arroz de calidad para mi bodega en SJL. Otros comerciantes de la zona están bienvenidos..."
                    className="w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary min-h-[100px]"
                    maxLength={200}
                  />
                  <div className="text-xs text-muted-foreground mt-2 text-right">
                    {formData.description.length}/200 caracteres
                  </div>
                </div>

                {/* Info DAO */}
                <div className="p-5 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
                  <div className="flex items-start gap-3">
                    <div className="text-3xl">🗳️</div>
                    <div>
                      <div className="font-bold text-purple-900 mb-2">Decisión democrática DAO</div>
                      <div className="text-sm text-purple-700 space-y-1">
                        <p>• El <span className="font-bold">centro de acopio</span> se votará democráticamente cuando la IA presente las cotizaciones</p>
                        <p>• Cada bodeguero participante tendrá un voto para elegir el proveedor y punto de entrega</p>
                        <p>• Todo el proceso es transparente y registrado en blockchain</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <div className="flex justify-between items-center pt-4">
              <Button variant="outline" onClick={() => setStep(2)} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Atrás
              </Button>
              <Button
                size="lg"
                onClick={() => setStep(4)}
                className="hover-scale bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8"
              >
                Continuar
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Review & Confirm */}
        {step === 4 && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full text-sm font-semibold mb-4">
                <Wallet className="h-4 w-4" />
                Paso 4: Confirmar y depositar
              </div>
              <h2 className="text-4xl font-bold">Revisa tu campaña</h2>
              <p className="text-muted-foreground text-lg">
                Todo listo! Solo falta tu depósito inicial para publicarla
              </p>
            </div>

            {/* Resumen */}
            <Card className="p-8 shadow-2xl border-2 border-purple-200">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4 pb-6 border-b-2">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-4xl shadow-lg">
                    🌾
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold">{selectedProduct}</h3>
                    <div className="text-muted-foreground">Campaña de compra grupal</div>
                  </div>
                  <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-lg px-4 py-2">
                    Activa en minutos
                  </Badge>
                </div>

                {/* Detalles */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-2">
                        <ShoppingCart className="h-5 w-5 text-gray-600" />
                        <span className="font-medium">Mi cantidad</span>
                      </div>
                      <span className="text-2xl font-bold">{formData.myQuantity} sacos</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-5 w-5 text-gray-600" />
                        <span className="font-medium">Precio objetivo</span>
                      </div>
                      <span className="text-2xl font-bold">S/{formData.targetPrice}</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-gray-600" />
                        <span className="font-medium">Plazo</span>
                      </div>
                      <span className="text-2xl font-bold">{formData.deadline} días</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-gray-600" />
                        <span className="font-medium">Participantes</span>
                      </div>
                      <span className="text-lg font-bold">{formData.minParticipants}-{formData.maxParticipants}</span>
                    </div>
                  </div>
                </div>

                {/* Descripción si hay */}
                {formData.description && (
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="text-sm font-medium text-gray-600 mb-2">Descripción</div>
                    <div className="text-gray-800">{formData.description}</div>
                  </div>
                )}

                {/* Depósito inicial */}
                <div className="pt-6 border-t-2">
                  <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-2xl p-6 border-2 border-orange-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-sm text-orange-700 font-medium mb-1">Tu depósito inicial</div>
                        <div className="text-xs text-orange-600">{formData.myQuantity} sacos × S/{formData.targetPrice}</div>
                      </div>
                      <div className="text-4xl font-bold text-orange-600">
                        S/{(formData.myQuantity * formData.targetPrice).toLocaleString()}
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Protegido por smart contract en Stellar</span>
                      </div>
                      <div className="flex items-center gap-2 text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Reembolso automático si no se alcanza el mínimo de participantes</span>
                      </div>
                      <div className="flex items-center gap-2 text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Conversión automática SOL → USDC</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Términos */}
            <Card className="p-6 bg-blue-50 border-2 border-blue-200">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-semibold mb-2">📋 ¿Qué pasa después?</p>
                  <ul className="space-y-1 text-blue-800">
                    <li>✓ Tu campaña se publicará inmediatamente</li>
                    <li>✓ Los bodegueros de tu zona podrán verla y unirse</li>
                    <li>✓ Recibirás notificaciones de cada nuevo participante</li>
                    <li>✓ La IA comenzará a cotizar automáticamente cuando se alcance el 50%</li>
                  </ul>
                </div>
              </div>
            </Card>

            <div className="flex justify-between items-center pt-4">
              <Button variant="outline" onClick={() => setStep(3)} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Atrás
              </Button>
              <Button
                size="lg"
                onClick={handleCreateCampaign}
                disabled={creating}
                className="hover-scale bg-gradient-to-r from-orange-500 to-pink-500 text-white px-12 py-7 text-lg shadow-2xl disabled:opacity-50"
              >
                {creating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Creando en blockchain...
                  </>
                ) : (
                  <>
                    <Wallet className="h-5 w-5 mr-2" />
                    Depositar S/{(formData.myQuantity * formData.targetPrice).toLocaleString()} y Publicar
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateCampaign;
