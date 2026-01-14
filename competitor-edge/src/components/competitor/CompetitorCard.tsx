import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface CompetitorMetric {
  label: string;
  value: string | number;
  percentage: number;
}

interface CompetitorCardProps {
  rank: number;
  name: string;
  logo?: string;
  marketShare: number;
  revenue: string;
  growth: number;
  metrics: CompetitorMetric[];
  colorIndex: number;
  delay?: number;
  isMainCompany?: boolean;
}

const colorClasses = [
  "bg-competitor-1",
  "bg-competitor-2",
  "bg-competitor-3",
  "bg-competitor-4",
  "bg-competitor-5",
];

const borderColors = [
  "border-l-competitor-1",
  "border-l-competitor-2",
  "border-l-competitor-3",
  "border-l-competitor-4",
  "border-l-competitor-5",
];

export function CompetitorCard({
  rank,
  name,
  marketShare,
  revenue,
  growth,
  metrics,
  colorIndex,
  delay = 0,
  isMainCompany = false
}: CompetitorCardProps) {
  const GrowthIcon = growth > 0 ? TrendingUp : growth < 0 ? TrendingDown : Minus;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.4, ease: "easeOut" }}
      className={cn(
        "competitor-card border-l-4",
        borderColors[colorIndex % 5],
        isMainCompany && "ring-2 ring-primary/30"
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl text-primary-foreground font-bold text-lg",
            colorClasses[colorIndex % 5]
          )}>
            #{rank}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              {name}
              {isMainCompany && (
                <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                  Your Company
                </span>
              )}
            </h3>
            <p className="text-sm text-muted-foreground">Market Share: {marketShare}%</p>
          </div>
        </div>
        <div className={cn(
          "flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium",
          growth > 0 ? "bg-primary/10 text-primary" : growth < 0 ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"
        )}>
          <GrowthIcon className="h-4 w-4" />
          {growth > 0 ? "+" : ""}{growth}%
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="glass-panel rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">Revenue</p>
          <p className="text-xl font-semibold text-foreground">{revenue}</p>
        </div>
        <div className="glass-panel rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">Market Position</p>
          <p className="text-xl font-semibold text-foreground">#{rank}</p>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Key Metrics</p>
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: delay + 0.1 + index * 0.05 }}
            className="space-y-1"
          >
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{metric.label}</span>
              <span className="text-foreground font-medium">{metric.value}</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${metric.percentage}%` }}
                transition={{ delay: delay + 0.2 + index * 0.05, duration: 0.6, ease: "easeOut" }}
                className={cn("h-full rounded-full", colorClasses[colorIndex % 5])}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
