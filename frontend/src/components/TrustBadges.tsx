import { Shield, Lock, CheckCircle, Award } from "lucide-react";

export const TrustBadges = () => {
  const badges = [
    { icon: Shield, text: "Pagos seguros", color: "text-success" },
    { icon: Lock, text: "Datos encriptados", color: "text-primary" },
    { icon: CheckCircle, text: "287 campañas exitosas", color: "text-success" },
    { icon: Award, text: "4.9/5 satisfacción", color: "text-warning" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {badges.map((badge, index) => (
        <div
          key={badge.text}
          className="flex items-center gap-3 p-4 rounded-xl bg-card border hover-lift animate-fade-in"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <badge.icon className={`h-6 w-6 ${badge.color}`} />
          <span className="text-sm font-medium">{badge.text}</span>
        </div>
      ))}
    </div>
  );
};
