import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ComparisonData {
  name: string;
  value: number;
  colorIndex: number;
}

interface ComparisonChartProps {
  title: string;
  data: ComparisonData[];
  unit?: string;
  delay?: number;
}

const colorClasses = [
  "bg-competitor-1",
  "bg-competitor-2",
  "bg-competitor-3",
  "bg-competitor-4",
  "bg-competitor-5",
];

export function ComparisonChart({ title, data, unit = "", delay = 0 }: ComparisonChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass-panel rounded-xl p-6"
    >
      <h3 className="text-lg font-semibold text-foreground mb-6">{title}</h3>
      <div className="space-y-4">
        {data.map((item, index) => {
          const percentage = (item.value / maxValue) * 100;
          return (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.1 + index * 0.08 }}
              className="space-y-2"
            >
              <div className="flex justify-between items-center">
                <span className="text-sm text-foreground font-medium">{item.name}</span>
                <span className="text-sm text-muted-foreground mono">
                  {item.value.toLocaleString()}{unit}
                </span>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ delay: delay + 0.2 + index * 0.08, duration: 0.7, ease: "easeOut" }}
                  className={cn("h-full rounded-full", colorClasses[item.colorIndex % 5])}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
