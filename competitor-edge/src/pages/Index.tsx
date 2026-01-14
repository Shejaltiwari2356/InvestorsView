import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Search, BarChart3, Shield, Zap, Globe, MessageSquare, Database, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";

export default function Index() {
    const navigate = useNavigate();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        navigate('/company-analysis');
    };

    return (
        <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden selection:bg-primary/20 selection:text-primary">
            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] z-10" />
            </div>

            <div className="relative z-10">
                {/* Navbar */}
                <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
                    <div className="flex items-center justify-between px-6 py-4 md:px-12 max-w-7xl mx-auto">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                                <Zap className="w-5 h-5 fill-current" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-foreground">InvestorView</span>
                        </div>

                        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                            <a href="#features" className="hover:text-primary transition-colors">Features</a>
                            <a href="#use-cases" className="hover:text-primary transition-colors">Use Cases</a>
                            <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
                        </div>

                        <div className="flex items-center gap-4">
                            <ModeToggle />
                            <Link to="/dashboard">
                                <Button variant="ghost" className="hidden sm:flex text-muted-foreground hover:text-primary hover:bg-primary/10">
                                    Log In
                                </Button>
                            </Link>
                            <Link to="/dashboard">
                                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
                                    Get Started
                                </Button>
                            </Link>
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <section className="pt-24 pb-32 px-6">
                    <div className="max-w-5xl mx-auto text-center space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            Now with Agentic AI V2.0
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1]"
                        >
                            Research Companion <br />
                            <span className="gradient-text">
                                Powered By Agentic AI
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
                        >
                            Deep dive into any company's financials, leadership, and market position with
                            autonomous AI agents that think like an investor.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="max-w-xl mx-auto mt-12"
                        >
                            <form onSubmit={handleSearch} className="relative group">
                                <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all opacity-50" />
                                <div className="relative flex items-center glass-panel rounded-2xl p-2 pl-6 transition-transform group-hover:scale-[1.01]">
                                    <Search className="w-5 h-5 text-muted-foreground mr-4" />
                                    <input
                                        type="text"
                                        placeholder="Enter a company (e.g., Tesla, Apple)..."
                                        className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground/50 text-lg"
                                    />
                                    <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-8 h-12 text-base shadow-lg shadow-primary/20">
                                        Analyze
                                    </Button>
                                </div>
                            </form>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="flex items-center justify-center gap-8 mt-12 text-sm text-muted-foreground font-medium"
                        >
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-primary" />
                                10K+ Companies Analyzed
                            </div>
                            <div className="w-1 h-1 rounded-full bg-border" />
                            <div>96% Data Accuracy</div>
                            <div className="w-1 h-1 rounded-full bg-border" />
                            <div>&lt;2m Analysis Time</div>
                        </motion.div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-24 px-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-muted/5" />
                    <div className="max-w-7xl mx-auto relative z-10">
                        <div className="text-center mb-16">
                            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Intelligence, Simplified</h2>
                            <h3 className="text-3xl md:text-4xl font-bold text-foreground">Everything you need to know, instantly.</h3>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                {
                                    icon: BarChart3,
                                    title: "Financial Intelligence",
                                    desc: "Real-time deep dives into valuation, revenue models, and growth metrics.",
                                    color: "text-primary",
                                },
                                {
                                    icon: Shield,
                                    title: "Risk Assessment",
                                    desc: "Proprietary algorithmic health rating and comprehensive risk factors.",
                                    color: "text-accent",
                                },
                                {
                                    icon: Database,
                                    title: "Multimodal Analysis",
                                    desc: "Process pitch decks, earnings calls videos, and PDF transcripts.",
                                    color: "text-primary",
                                },
                                {
                                    icon: MessageSquare,
                                    title: "AI Consultant",
                                    desc: "Interactive chat with an expert agent for data-backed answers.",
                                    color: "text-accent",
                                }
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -5 }}
                                    className="glass-panel p-8 rounded-3xl hover:border-primary/30 transition-all cursor-default group"
                                >
                                    <div className={`w-14 h-14 rounded-2xl bg-secondary/50 ${feature.color} flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors`}>
                                        <feature.icon className="w-7 h-7" />
                                    </div>
                                    <h4 className="text-xl font-bold text-foreground mb-3">{feature.title}</h4>
                                    <p className="text-muted-foreground leading-relaxed text-sm">
                                        {feature.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Dashboard Preview / Use Cases (Added to match context) */}
                <section id="use-cases" className="py-24 px-6">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="space-y-8">
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                                    Deep insights for every stakeholder
                                </h2>
                                <div className="space-y-6">
                                    {[
                                        {
                                            title: "For VCs & Angels",
                                            desc: "Automate due diligence and screen startups 10x faster.",
                                            icon: Users
                                        },
                                        {
                                            title: "For Founders",
                                            desc: "Stress-test your pitch deck before meeting investors.",
                                            icon: TrendingUp
                                        },
                                        {
                                            title: "For Analysts",
                                            desc: "Aggregate market data without opening 50 tabs.",
                                            icon: BarChart3
                                        }
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-4">
                                            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                                <item.icon className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-semibold text-foreground">{item.title}</h4>
                                                <p className="text-muted-foreground">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
                                <div className="relative glass-panel rounded-2xl p-2 border-border/50">
                                    <div className="bg-card rounded-xl overflow-hidden border border-border/50 aspect-video flex items-center justify-center relative">
                                        {/* Mock UI */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-card to-background" />
                                        <div className="relative z-10 text-center space-y-2">
                                            <Zap className="w-12 h-12 text-primary mx-auto mb-4" />
                                            <div className="text-lg font-medium text-foreground">AI Analysis in Progress</div>
                                            <div className="flex gap-2 justify-center">
                                                <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                                                <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                                                <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24 px-6">
                    <div className="max-w-5xl mx-auto">
                        <div className="relative rounded-[2.5rem] overflow-hidden glass-panel px-8 py-20 text-center border-primary/20">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 opacity-50" />
                            <div className="absolute -top-[50%] -left-[20%] w-[100%] h-[100%] rounded-full bg-primary/20 blur-[100px]" />

                            <div className="relative z-10 space-y-8">
                                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                                    Ready to see the unseen?
                                </h2>
                                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                                    Join thousands of investors and analysts using InvestorView to make data-driven decisions faster.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                                    <Link to="/dashboard">
                                        <Button size="lg" className="h-14 px-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-lg shadow-xl shadow-primary/20">
                                            Start Analyzing Now
                                        </Button>
                                    </Link>
                                    <Link to="/dashboard">
                                        <Button variant="outline" size="lg" className="h-14 px-8 rounded-full border-border hover:bg-muted font-semibold text-lg">
                                            Talk to Sales
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="py-12 px-6 border-t border-border bg-background">
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-muted-foreground text-sm">
                        <div className="flex items-center gap-2">
                            <div className="p-1 rounded bg-primary/10">
                                <Zap className="w-4 h-4 text-primary" />
                            </div>
                            <span className="font-semibold text-foreground">InvestorView</span>
                            <span>© 2024</span>
                        </div>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
                            <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
}
