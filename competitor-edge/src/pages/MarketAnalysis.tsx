import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Search, Loader2, Sparkles, BarChart3, Target, Users, Globe, Zap, Shield, AlertTriangle, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { analyzeMarket } from "@/lib/api";
import type { MarketAnalysisResponse, SWOTPoint } from "@/types/api";

// SWOT Card Component
function SWOTCard({
  title,
  items,
  colorClass,
  icon: Icon,
  delay = 0
}: {
  title: string;
  items: SWOTPoint[];
  colorClass: string;
  icon: React.ElementType;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-panel rounded-xl p-5"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${colorClass}`}>
          <Icon className="h-4 w-4" />
        </div>
        <h4 className="font-semibold text-foreground">{title}</h4>
      </div>
      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground italic">No data available</p>
        ) : (
          items.map((item, index) => (
            <div key={index} className="border-l-2 border-border pl-3">
              <p className="text-sm font-medium text-foreground">{item.point}</p>
              <p className="text-xs text-muted-foreground mt-1">{item.evidence}</p>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}

// Metric Card Component
function MetricCard({
  label,
  value,
  icon: Icon,
  delay = 0
}: {
  label: string;
  value: string;
  icon: React.ElementType;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      className="glass-panel rounded-xl p-4 text-center"
    >
      <div className="flex h-10 w-10 mx-auto items-center justify-center rounded-lg bg-primary/10 text-primary mb-3">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </motion.div>
  );
}

// PESTLE Section Component
function PESTLESection({ pestle }: { pestle: MarketAnalysisResponse['pestle_analysis'] }) {
  const items = [
    { key: 'political', label: 'Political', value: pestle.political, color: 'bg-red-500/10 text-red-500' },
    { key: 'economic', label: 'Economic', value: pestle.economic, color: 'bg-green-500/10 text-green-500' },
    { key: 'social', label: 'Social', value: pestle.social, color: 'bg-blue-500/10 text-blue-500' },
    { key: 'technological', label: 'Technological', value: pestle.technological, color: 'bg-purple-500/10 text-purple-500' },
    { key: 'legal', label: 'Legal', value: pestle.legal, color: 'bg-orange-500/10 text-orange-500' },
    { key: 'environmental', label: 'Environmental', value: pestle.environmental, color: 'bg-teal-500/10 text-teal-500' },
  ];

  return (
    <div className="glass-panel rounded-xl p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <Globe className="h-5 w-5 text-primary" />
        PESTLE Analysis
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, index) => (
          <motion.div
            key={item.key}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="p-4 rounded-lg bg-secondary/50"
          >
            <div className={`inline-flex items-center gap-2 px-2 py-1 rounded-md ${item.color} text-xs font-medium mb-2`}>
              {item.label}
            </div>
            <p className="text-sm text-foreground">{item.value || 'No data available'}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function MarketAnalysis() {
  const [companyName, setCompanyName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<MarketAnalysisResponse | null>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!companyName.trim()) {
      toast({
        title: "Company name required",
        description: "Please enter a company name to analyze",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setReport(null);

    try {
      const result = await analyzeMarket(companyName.trim());
      setReport(result);
      toast({
        title: "Analysis Complete",
        description: `Market analysis for ${result.company_name} is ready`,
      });
    } catch (error) {
      console.error("Analysis error:", error);
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Failed to analyze market. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAnalyze();
    }
  };

  return (
    <PageLayout title="Market Analysis" subtitle="Comprehensive sector insights and trend forecasting">
      <div className="space-y-8">
        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
              <TrendingUp className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Market Analysis</h2>
              <p className="text-sm text-muted-foreground">Enter a company to analyze its market position with SWOT/PESTLE</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter company name..."
                className="h-14 pl-12 text-lg bg-secondary border-border focus:border-primary"
                disabled={isLoading}
              />
            </div>
            <Button
              onClick={handleAnalyze}
              disabled={isLoading}
              variant="default"
              size="lg"
              className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Analyze
                </>
              )}
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground">Quick search:</span>
            {["Tesla", "Apple", "Microsoft", "Netflix", "Spotify"].map((name) => (
              <button
                key={name}
                onClick={() => setCompanyName(name)}
                disabled={isLoading}
                className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors disabled:opacity-50"
              >
                {name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Loading State */}
        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="relative">
                <div className="h-20 w-20 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <BarChart3 className="h-8 w-8 text-primary" />
                </div>
              </div>
              <p className="mt-6 text-lg text-muted-foreground">Conducting market analysis...</p>
              <p className="text-sm text-muted-foreground/70">Gathering financial KPIs and market data for {companyName}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence mode="wait">
          {report && !isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    <span className="gradient-text">{report.company_name}</span> Market Analysis
                  </h2>
                  <p className="text-muted-foreground">
                    Sector: <span className="text-primary">{report.sector}</span> •
                    Est. Market Cap: <span className="text-primary">{report.estimated_market_cap}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-sm font-medium">AI-Generated</span>
                </div>
              </motion.div>

              {/* Executive Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-panel rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-foreground mb-3">Executive Summary</h3>
                <p className="text-muted-foreground">{report.executive_summary}</p>
              </motion.div>

              {/* Financial KPIs */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <MetricCard
                  label="Revenue Growth (YoY)"
                  value={report.financial_kpis.revenue_growth_yoy}
                  icon={TrendingUp}
                  delay={0.2}
                />
                <MetricCard
                  label="Gross Profit Margin"
                  value={report.financial_kpis.gross_profit_margin}
                  icon={BarChart3}
                  delay={0.25}
                />
                <MetricCard
                  label="EBITDA Margin"
                  value={report.financial_kpis.ebitda_margin}
                  icon={Target}
                  delay={0.3}
                />
                <MetricCard
                  label="Debt to Equity"
                  value={report.financial_kpis.debt_to_equity}
                  icon={Shield}
                  delay={0.35}
                />
                <MetricCard
                  label="Return on Equity"
                  value={report.financial_kpis.return_on_equity_roe}
                  icon={Zap}
                  delay={0.4}
                />
              </div>

              {/* Market Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-panel rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-foreground mb-4">Market Statistics</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-secondary/50">
                    <p className="text-xs text-muted-foreground mb-1">Industry CAGR (2025-2030)</p>
                    <p className="text-xl font-bold text-primary">{report.market_stats.industry_cagr}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/50">
                    <p className="text-xs text-muted-foreground mb-1">Market Share</p>
                    <p className="text-xl font-bold text-primary">{report.market_stats.market_share_percentage}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/50">
                    <p className="text-xs text-muted-foreground mb-1">Avg. Customer Acquisition Cost</p>
                    <p className="text-xl font-bold text-primary">{report.market_stats.avg_customer_acquisition_cost || 'N/A'}</p>
                  </div>
                </div>
              </motion.div>

              {/* Key Trends */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="glass-panel rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-foreground mb-4">Key Trends</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {report.key_trends.map((trend, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                      <ChevronRight className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <p className="text-sm text-foreground">{trend}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* SWOT Analysis */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">SWOT Analysis</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <SWOTCard
                    title="Strengths"
                    items={report.swot_analysis.strengths}
                    colorClass="bg-green-500/10 text-green-500"
                    icon={Shield}
                    delay={0.4}
                  />
                  <SWOTCard
                    title="Weaknesses"
                    items={report.swot_analysis.weaknesses}
                    colorClass="bg-red-500/10 text-red-500"
                    icon={AlertTriangle}
                    delay={0.45}
                  />
                  <SWOTCard
                    title="Opportunities"
                    items={report.swot_analysis.opportunities}
                    colorClass="bg-blue-500/10 text-blue-500"
                    icon={TrendingUp}
                    delay={0.5}
                  />
                  <SWOTCard
                    title="Threats"
                    items={report.swot_analysis.threats}
                    colorClass="bg-orange-500/10 text-orange-500"
                    icon={Zap}
                    delay={0.55}
                  />
                </div>
              </div>

              {/* PESTLE Analysis */}
              <PESTLESection pestle={report.pestle_analysis} />

              {/* Competitor Landscape */}
              {report.competitor_landscape.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="glass-panel rounded-xl p-6"
                >
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Competitor Landscape
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {report.competitor_landscape.map((competitor, index) => (
                      <div key={index} className="p-4 rounded-lg bg-secondary/50">
                        <h4 className="font-medium text-foreground">{competitor.competitor_name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">Market Share: {competitor.market_share_estimate}</p>
                        <p className="text-xs text-muted-foreground/70 mt-2">{competitor.competitive_advantage}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Recommendation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="glass-panel rounded-xl p-6 border-l-4 border-primary"
              >
                <h3 className="text-lg font-semibold text-foreground mb-3">Investment Recommendation</h3>
                <p className="text-muted-foreground">{report.recommendation}</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!report && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-secondary mb-6">
              <TrendingUp className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No Analysis Yet</h3>
            <p className="text-muted-foreground text-center max-w-md">
              Enter a company name above to get comprehensive market analysis including
              SWOT analysis, PESTLE framework, financial KPIs, and competitor landscape.
            </p>
          </motion.div>
        )}
      </div>
    </PageLayout>
  );
}
