import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MarketShareData {
  name: string;
  share: number;
  colorIndex: number;
}

interface MarketSharePieProps {
  data: MarketShareData[];
  delay?: number;
}

const colorClasses = [
  "bg-competitor-1",
  "bg-competitor-2",
  "bg-competitor-3",
  "bg-competitor-4",
  "bg-competitor-5",
];

export function MarketSharePie({ data, delay = 0 }: MarketSharePieProps) {
  let cumulativeOffset = 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      className="glass-panel rounded-xl p-6"
    >
      <h3 className="text-lg font-semibold text-foreground mb-6">Market Share Distribution</h3>
      
      <div className="flex items-center justify-center gap-8">
        {/* Pie Chart */}
        <div className="relative w-48 h-48">
          <svg viewBox="0 0 100 100" className="transform -rotate-90 w-full h-full">
            {data.map((item, index) => {
              const offset = cumulativeOffset;
              cumulativeOffset += item.share;
              const strokeDasharray = `${item.share} ${100 - item.share}`;
              const colors = [
                "hsl(160, 84%, 39%)",
                "hsl(200, 80%, 45%)",
                "hsl(270, 70%, 50%)",
                "hsl(45, 93%, 47%)",
                "hsl(0, 72%, 51%)",
              ];

              return (
                <motion.circle
                  key={item.name}
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke={colors[item.colorIndex % 5]}
                  strokeWidth="20"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={-offset}
                  initial={{ strokeDasharray: "0 100" }}
                  animate={{ strokeDasharray }}
                  transition={{ delay: delay + 0.2 + index * 0.1, duration: 0.8, ease: "easeOut" }}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{data.length}</p>
              <p className="text-xs text-muted-foreground">Companies</p>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="space-y-3">
          {data.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.3 + index * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className={cn(
                "w-4 h-4 rounded-sm",
                colorClasses[item.colorIndex % 5]
              )} />
              <span className="text-sm text-foreground">{item.name}</span>
              <span className="text-sm text-muted-foreground ml-auto mono">{item.share}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
