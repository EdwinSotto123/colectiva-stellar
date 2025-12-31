import { Card } from "./ui/card";

interface QuickStat {
  label: string;
  value: string;
  trend: string;
  trendUp: boolean;
}

export const QuickStats = () => {
  const stats: QuickStat[] = [
    { label: "Activos Hoy", value: "28", trend: "+12%", trendUp: true },
    { label: "Total Ahorrado", value: "S/12.4K", trend: "+8%", trendUp: true },
    { label: "Nuevas Campañas", value: "5", trend: "+2", trendUp: true },
    { label: "En Votación", value: "3", trend: "-1", trendUp: false },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card
          key={stat.label}
          className="p-4 hover-lift animate-fade-in gradient-card"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-bold">{stat.value}</span>
              <span
                className={`text-xs font-semibold ${
                  stat.trendUp ? "text-success" : "text-error"
                }`}
              >
                {stat.trend}
              </span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
