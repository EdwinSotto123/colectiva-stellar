import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Wallet, TrendingUp, ShoppingBag, Award, Copy, ExternalLink, Plus, Send, Download, Settings, LogOut, CheckCircle2, Clock, Package, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

const Profile = () => {
  const navigate = useNavigate();
  const [isWalletConnected, setIsWalletConnected] = useState(true);
  const [showBuyModal, setShowBuyModal] = useState(false);

  // Mock user data
  const user = {
    name: "María López",
    username: "@marialopez",
    walletAddress: "GDQP2KPQGKIHYJGXNUIYOMHARUARCA7DJT5FO2FFOOUJ3B2NOKM3HUFW",
    walletShort: "GDQP2...3HUFW",
    network: "Stellar Testnet",
    usdcBalance: 245.50,
    penBalance: 900.00,
    reputation: 98,
    totalSaved: 1840,
    campaignsCompleted: 12,
    campaignsActive: 4,
    memberSince: "Enero 2024",
    avatar: "ML"
  };

  const transactions = [
    {
      id: "1",
      type: "deposit",
      description: "Compra de USDC",
      amount: "+$50.00",
      date: "Hace 2 horas",
      status: "completed",
      txHash: "abc123def456789012345678901234567890123456789012345678901234"
    },
    {
      id: "2",
      type: "campaign",
      description: "Unión a campaña: Arroz Paisana 50kg",
      amount: "-$166.00",
      date: "Hace 1 día",
      status: "completed",
      txHash: "123abc456def789012345678901234567890123456789012345678901234"
    },
    {
      id: "3",
      type: "refund",
      description: "Reembolso: Azúcar Premium",
      amount: "+$75.00",
      date: "Hace 3 días",
      status: "completed",
      txHash: "789ghi012jkl345678901234567890123456789012345678901234567890"
    },
    {
      id: "4",
      type: "campaign",
      description: "Unión a campaña: Aceite Primor",
      amount: "-$92.00",
      date: "Hace 5 días",
      status: "completed",
      txHash: "345mno678pqr901234567890123456789012345678901234567890123456"
    }
  ];

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(user.walletAddress);
    toast.success("Dirección copiada", {
      description: "La dirección de tu wallet ha sido copiada al portapapeles"
    });
  };

  const handleConnectWallet = () => {
    toast.success("Wallet conectada", {
      description: "Freighter conectada exitosamente"
    });
    setIsWalletConnected(true);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-lg border-b sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate("/dashboard")}
              className="gap-2"
            >
              <ArrowLeft className="h-5 w-5" />
              Volver
            </Button>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
              <Button variant="outline" className="gap-2">
                <LogOut className="h-5 w-5" />
                Salir
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <Card className="p-6 text-center animate-fade-in">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4 shadow-lg">
                {user.avatar}
              </div>
              <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
              <p className="text-muted-foreground mb-4">{user.username}</p>

              <div className="flex items-center justify-center gap-2 mb-4">
                <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                  <Award className="h-3 w-3 mr-1" />
                  Top 5% usuarios
                </Badge>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reputación:</span>
                  <span className="font-bold">{user.reputation}/100</span>
                </div>
                <Progress value={user.reputation} className="h-2" />

                <div className="flex justify-between pt-2 border-t">
                  <span className="text-muted-foreground">Miembro desde:</span>
                  <span className="font-medium">{user.memberSince}</span>
                </div>
              </div>
            </Card>

            {/* Stats Cards */}
            <Card className="p-6 animate-slide-up">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Estadísticas
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Ahorrado total</div>
                      <div className="font-bold">S/{user.totalSaved}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Completadas</div>
                      <div className="font-bold">{user.campaignsCompleted} campañas</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                      <ShoppingBag className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">En progreso</div>
                      <div className="font-bold">{user.campaignsActive} campañas</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column - Wallet & Transactions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Wallet Card */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 animate-fade-in">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Wallet className="h-6 w-6 text-primary" />
                  Tu Wallet Stellar
                </h2>
                {isWalletConnected ? (
                  <Badge className="bg-emerald-500 text-white">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Conectada
                  </Badge>
                ) : (
                  <Button size="sm" onClick={handleConnectWallet}>
                    Conectar Wallet
                  </Button>
                )}
              </div>

              {/* Wallet Address */}
              <div className="mb-6 p-4 bg-white rounded-xl border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Dirección del Wallet</div>
                    <div className="font-mono font-bold text-sm">{user.walletShort}</div>
                    <div className="text-xs text-muted-foreground mt-1">{user.network}</div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={handleCopyAddress}>
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(`https://stellar.expert/explorer/testnet/account/${user.walletAddress}`, '_blank')}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Balances */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-white rounded-xl border-2 border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm text-muted-foreground">USDC Balance</div>
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-lg">💵</span>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-blue-600">${user.usdcBalance}</div>
                  <div className="text-xs text-muted-foreground mt-1">≈ S/{(user.usdcBalance * 3.75).toFixed(2)}</div>
                </div>

                <div className="p-4 bg-white rounded-xl border-2 border-purple-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm text-muted-foreground">Soles (PEN)</div>
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                      <span className="text-lg">🇵🇪</span>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-purple-600">S/{user.penBalance}</div>
                  <div className="text-xs text-muted-foreground mt-1">Disponible para convertir</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-3">
                <Button
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover-scale"
                  onClick={() => setShowBuyModal(true)}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Comprar USDC
                </Button>
                <Button variant="outline" className="hover-scale">
                  <Send className="h-4 w-4 mr-1" />
                  Enviar
                </Button>
                <Button variant="outline" className="hover-scale">
                  <Download className="h-4 w-4 mr-1" />
                  Retirar
                </Button>
              </div>

              {/* Info */}
              <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-blue-900">
                    <p className="font-semibold mb-1">Seguridad Stellar</p>
                    <p>Tus fondos están protegidos por la red Stellar. Transacciones ultra rápidas (~5 seg) y fees mínimas (menos de $0.001).</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Transactions */}
            <Card className="p-6 animate-slide-up">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Clock className="h-6 w-6 text-primary" />
                Historial de Transacciones
              </h2>

              <div className="space-y-3">
                {transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center gap-4 p-4 bg-white rounded-xl border hover:shadow-md transition-shadow">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tx.type === 'deposit' ? 'bg-emerald-100' :
                      tx.type === 'refund' ? 'bg-blue-100' :
                        'bg-purple-100'
                      }`}>
                      {tx.type === 'deposit' ? <Plus className="h-6 w-6 text-emerald-600" /> :
                        tx.type === 'refund' ? <Download className="h-6 w-6 text-blue-600" /> :
                          <Package className="h-6 w-6 text-purple-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold">{tx.description}</div>
                      <div className="text-sm text-muted-foreground">{tx.date}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {tx.status === 'completed' ? 'Completado' : 'Pendiente'}
                        </Badge>
                        <button
                          className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                          onClick={() => window.open(`https://stellar.expert/explorer/testnet/tx/${tx.txHash}`, '_blank')}
                        >
                          Ver en Stellar Expert
                          <ExternalLink className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <div className={`text-lg font-bold ${tx.amount.startsWith('+') ? 'text-emerald-600' : 'text-red-600'
                      }`}>
                      {tx.amount}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <Button variant="outline">Ver todas las transacciones</Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Buy USDC Modal */}
      {showBuyModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowBuyModal(false)}>
          <Card className="max-w-2xl w-full p-8 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Comprar USDC</h2>
              <Button variant="ghost" size="icon" onClick={() => setShowBuyModal(false)}>
                ✕
              </Button>
            </div>

            {/* Buy Options */}
            <div className="space-y-4">
              {/* Option 1: Card */}
              <div className="p-4 border-2 border-blue-200 rounded-xl hover:bg-blue-50 cursor-pointer transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-2xl">
                    💳
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">Tarjeta de Crédito/Débito</h3>
                    <p className="text-sm text-muted-foreground">Compra instantánea con Visa o Mastercard</p>
                    <Badge className="mt-2 bg-emerald-500 text-white">Recomendado</Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Fee</div>
                    <div className="font-bold">2.9%</div>
                  </div>
                </div>
              </div>

              {/* Option 2: Bank Transfer */}
              <div className="p-4 border-2 border-purple-200 rounded-xl hover:bg-purple-50 cursor-pointer transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl">
                    🏦
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">Transferencia Bancaria</h3>
                    <p className="text-sm text-muted-foreground">BCP, Interbank, BBVA - Procesa en 1-2 días</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Fee</div>
                    <div className="font-bold">0.5%</div>
                  </div>
                </div>
              </div>

              {/* Option 3: Crypto */}
              <div className="p-4 border-2 border-orange-200 rounded-xl hover:bg-orange-50 cursor-pointer transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white text-2xl">
                    ₿
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">Swap desde Crypto</h3>
                    <p className="text-sm text-muted-foreground">Convierte XLM, BTC u otras cryptos a USDC</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Fee</div>
                    <div className="font-bold">0.3%</div>
                  </div>
                </div>
              </div>

              {/* Option 4: Yape/Plin */}
              <div className="p-4 border-2 border-emerald-200 rounded-xl hover:bg-emerald-50 cursor-pointer transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white text-2xl">
                    📱
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">Yape / Plin</h3>
                    <p className="text-sm text-muted-foreground">Pago instantáneo desde tu app favorita</p>
                    <Badge className="mt-2 bg-blue-500 text-white">Más rápido</Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Fee</div>
                    <div className="font-bold">1.5%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
              <div className="flex items-start gap-2">
                <Shield className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-semibold mb-1">Proceso Seguro</p>
                  <ul className="space-y-1">
                    <li>• Los fondos van directo a tu wallet de Stellar</li>
                    <li>• Tasa de cambio: 1 USDC = 3.75 PEN</li>
                    <li>• Sin límites mínimos o máximos</li>
                    <li>• Procesadores de pago certificados PCI-DSS</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button
                className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white h-12 text-lg"
                onClick={() => {
                  toast.success("Redirigiendo...", {
                    description: "Serás redirigido al procesador de pagos"
                  });
                  setShowBuyModal(false);
                }}
              >
                Continuar con la compra
              </Button>
              <Button variant="outline" onClick={() => setShowBuyModal(false)}>
                Cancelar
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Profile;

