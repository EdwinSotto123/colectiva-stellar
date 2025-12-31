// Componente para conectar wallet
import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Wallet, Copy, ExternalLink, CheckCircle2 } from 'lucide-react';
import { useWallet } from '@/hooks/useWallet';
import { formatAddress, getExplorerUrl } from '@/lib/blockchain';
import { toast } from 'sonner';

export const WalletConnect = () => {
  const { connected, address, user, balance, loading, connect, disconnect } = useWallet();
  const [open, setOpen] = useState(false);

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      toast.success('Dirección copiada al portapapeles');
    }
  };

  if (connected && address) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            className="gap-2 hover-scale border-2 border-primary"
          >
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <Wallet className="h-4 w-4" />
            {formatAddress(address)}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              Wallet Conectada
            </DialogTitle>
            <DialogDescription>
              Tu wallet de Stellar está conectada y lista
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Address */}
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">Dirección</div>
              <div className="flex items-center justify-between">
                <code className="text-sm font-mono">{formatAddress(address)}</code>
                <div className="flex gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={copyAddress}
                    className="h-8 w-8"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => window.open(getExplorerUrl('address', address), '_blank')}
                    className="h-8 w-8"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* User Info */}
            {user && (
              <div className="p-4 bg-muted rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">Usuario</div>
                <div className="font-semibold">{user.name}</div>
                <div className="text-sm text-muted-foreground">
                  Reputación: {user.reputation}/100
                </div>
              </div>
            )}

            {/* Balance */}
            {balance && (
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-blue-50 rounded-lg text-center">
                  <div className="text-xs text-gray-600 mb-1">USDC</div>
                  <div className="font-bold text-blue-600">
                    {balance.USDC.toLocaleString()}
                  </div>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg text-center">
                  <div className="text-xs text-gray-600 mb-1">SOL</div>
                  <div className="font-bold text-purple-600">
                    {balance.SOL.toFixed(2)}
                  </div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg text-center">
                  <div className="text-xs text-gray-600 mb-1">PEN</div>
                  <div className="font-bold text-green-600">
                    {balance.PEN.toLocaleString()}
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-2 pt-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  disconnect();
                  setOpen(false);
                  toast.info('Wallet desconectada');
                }}
              >
                Desconectar
              </Button>
              <Button
                variant="default"
                className="flex-1"
                onClick={() => setOpen(false)}
              >
                Cerrar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Button
      onClick={connect}
      disabled={loading}
      className="gap-2 hover-scale gradient-tech text-white"
    >
      {loading ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          Conectando...
        </>
      ) : (
        <>
          <Wallet className="h-4 w-4" />
          Conectar Wallet
        </>
      )}
    </Button>
  );
};

