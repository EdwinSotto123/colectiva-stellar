import { MapPin, Clock, TrendingDown } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Card } from "./ui/card";

interface CampaignCardProps {
  id: string;
  product: string;
  imageUrl: string;
  current: number;
  total: number;
  priceTarget: number;
  priceRetail: number;
  distance: string;
  daysLeft: number;
  onJoin: () => void;
}

export const CampaignCard = ({
  product,
  imageUrl,
  current,
  total,
  priceTarget,
  priceRetail,
  distance,
  daysLeft,
  onJoin,
}: CampaignCardProps) => {
  const progress = (current / total) * 100;
  const savings = Math.round(((priceRetail - priceTarget) / priceRetail) * 100);
  const isUrgent = daysLeft < 2;

  return (
    <Card className="p-4 hover-lift">
      <div className="flex gap-4">
        <img
          src={imageUrl}
          alt={product}
          className="w-20 h-20 rounded-lg object-cover"
        />
        
        <div className="flex-1 space-y-2">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-base">{product}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-muted-foreground">
                  {current}/{total} unidades
                </span>
                <Badge variant="success" className="text-xs">
                  {savings}% ahorro
                </Badge>
              </div>
            </div>
          </div>

          <Progress value={progress} className="h-2" />

          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-bold text-primary">
                S/{priceTarget}
              </span>
              <span className="text-sm text-muted-foreground line-through ml-2">
                S/{priceRetail}
              </span>
            </div>

            <Button onClick={onJoin} size="sm" className="hover-scale">
              Unirme →
            </Button>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {distance}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {isUrgent ? (
                <Badge variant="error" className="text-xs">
                  ¡{daysLeft}d restantes!
                </Badge>
              ) : (
                `${daysLeft} días`
              )}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};
