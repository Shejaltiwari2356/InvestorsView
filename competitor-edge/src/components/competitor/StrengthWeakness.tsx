import { motion } from "framer-motion";
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface CompanyAnalysis {
  name: string;
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  colorIndex: number;
}

interface StrengthWeaknessProps {
  companies: CompanyAnalysis[];
  delay?: number;
}

const borderColors = [
  "border-competitor-1",
  "border-competitor-2",
  "border-competitor-3",
  "border-competitor-4",
  "border-competitor-5",
];

export function StrengthWeakness({ companies, delay = 0 }: StrengthWeaknessProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass-panel rounded-xl p-6"
    >
      <h3 className="text-lg font-semibold text-foreground mb-6">SWOT Analysis Summary</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {companies.slice(0, 3).map((company, companyIndex) => (
          <motion.div
            key={company.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.1 + companyIndex * 0.1 }}
            className={cn(
              "glass-panel rounded-lg p-4 border-t-4",
              borderColors[company.colorIndex % 5]
            )}
          >
            <h4 className="font-semibold text-foreground mb-4">{company.name}</h4>
            
            <div className="space-y-4">
              {/* Strengths */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium text-primary uppercase tracking-wider">Strengths</span>
                </div>
                <ul className="space-y-1">
                  {company.strengths.map((strength, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <XCircle className="h-4 w-4 text-destructive" />
                  <span className="text-xs font-medium text-destructive uppercase tracking-wider">Weaknesses</span>
                </div>
                <ul className="space-y-1">
                  {company.weaknesses.map((weakness, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-destructive mt-1">•</span>
                      {weakness}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Opportunities */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="h-4 w-4 text-accent" />
                  <span className="text-xs font-medium text-accent uppercase tracking-wider">Opportunities</span>
                </div>
                <ul className="space-y-1">
                  {company.opportunities.map((opportunity, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      {opportunity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
