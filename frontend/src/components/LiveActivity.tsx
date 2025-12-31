import { useEffect, useState } from "react";
import { ShoppingCart, TrendingUp, Users } from "lucide-react";
import { Card } from "./ui/card";

interface Activity {
  id: number;
  type: "join" | "save" | "complete";
  message: string;
  time: string;
}

export const LiveActivity = () => {
  const [activities, setActivities] = useState<Activity[]>([
    { id: 1, type: "join", message: "María se unió a Arroz Paisana 50kg", time: "Hace 2 min" },
    { id: 2, type: "save", message: "Carlos ahorró S/45 en Azúcar", time: "Hace 5 min" },
    { id: 3, type: "complete", message: "Campaña de Aceite completada", time: "Hace 8 min" },
  ]);

  const getIcon = (type: Activity["type"]) => {
    switch (type) {
      case "join":
        return <Users className="h-4 w-4 text-primary" />;
      case "save":
        return <TrendingUp className="h-4 w-4 text-success" />;
      case "complete":
        return <ShoppingCart className="h-4 w-4 text-warning" />;
    }
  };

  return (
    <Card className="p-6">
      <h3 className="font-bold mb-4 flex items-center gap-2">
        <div className="w-2 h-2 bg-success rounded-full animate-pulse-glow"></div>
        Actividad en vivo
      </h3>
      <div className="space-y-3">
        {activities.map((activity, index) => (
          <div
            key={activity.id}
            className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="p-2 rounded-lg bg-primary/10">
              {getIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{activity.message}</p>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
