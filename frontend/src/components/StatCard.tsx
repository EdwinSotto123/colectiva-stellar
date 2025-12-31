import { LucideIcon } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  subtitle?: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
}

export const StatCard = ({
  title,
  value,
  icon: Icon,
  subtitle,
  change,
  changeType = "neutral",
}: StatCardProps) => {
  const changeVariant =
    changeType === "positive"
      ? "success"
      : changeType === "negative"
      ? "error"
      : "default";

  return (
    <Card className="p-6 hover-lift">
      <div className="flex items-start justify-between">
        <div className="space-y-2 flex-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-4xl font-bold animate-count-up">{value}</p>
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
          {change && (
            <Badge variant={changeVariant} className="mt-2">
              {change}
            </Badge>
          )}
        </div>
        <div className="p-3 rounded-lg bg-primary/10">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      </div>
    </Card>
  );
};
