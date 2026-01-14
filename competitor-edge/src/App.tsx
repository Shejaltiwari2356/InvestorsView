import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import UserDashboard from "./pages/UserDashboard";
import CompanyAnalysis from "./pages/CompanyAnalysis";
import MarketAnalysis from "./pages/MarketAnalysis";
import CompetitorAnalysis from "./pages/CompetitorAnalysis";
import PitchAnalyzer from "./pages/PitchAnalyzer";
import VoicePitch from "./pages/VoicePitch";
import PitchResults from "./pages/PitchResults";
import FactChecker from "./pages/FactChecker";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/company-analysis" element={<CompanyAnalysis />} />
            <Route path="/market-analysis" element={<MarketAnalysis />} />
            <Route path="/competitor-analysis" element={<CompetitorAnalysis />} />
            <Route path="/pitch-analyzer" element={<PitchAnalyzer />} />
            <Route path="/voice-pitch" element={<VoicePitch />} />
            <Route path="/voice-pitch/:callId" element={<PitchResults />} />
            <Route path="/fact-checker" element={<FactChecker />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;

