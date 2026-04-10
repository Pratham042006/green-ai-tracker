import { useState } from "react";
import { Zap, Globe, History, Filter } from "lucide-react";
import EmissionsCard from "@/components/EmissionsCard";
import CreditsRequiredCard from "@/components/CreditsRequiredCard";
import GreenScoreCard from "@/components/GreenScoreCard";
import CarbonProjectCard from "@/components/CarbonProjectCard";
import type { CarbonProject } from "@/components/CarbonProjectCard";
import EmissionsChart, { CategoryPieChart } from "@/components/EmissionsChart";
import TransactionHistory from "@/components/TransactionHistory";
import type { Transaction } from "@/components/TransactionHistory";
import PDFReportButton from "@/components/PDFReportButton";
import { carbonProjects } from "@/data/projects";

type Category = "all" | "forestry" | "solar" | "agriculture";

const Index = () => {
  const [creditsBought, setCreditsBought] = useState(0);
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [showHistory, setShowHistory] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([
    { hash: "0x7a3f...e21b", action: "Model Training Logged", co2: "12.4 kg", time: "2 hours ago" },
    { hash: "0x9c1d...f83a", action: "Credit Purchase", co2: "-5.0 kg", time: "5 hours ago" },
    { hash: "0x2e8b...a47c", action: "Inference Batch Logged", co2: "3.1 kg", time: "1 day ago" },
  ]);

  const handleBuy = (amount: number, project: CarbonProject) => {
    setCreditsBought((p) => p + amount);
    const hash = `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`;
    const cost = `₹${(amount * project.pricePerCredit).toLocaleString("en-IN")}`;
    setTransactions((prev) => [
      {
        hash,
        action: `Bought ${amount} from ${project.name.split(" ").slice(0, 2).join(" ")}`,
        co2: `-${(amount * parseFloat(project.co2PerCredit)).toFixed(1)} kg`,
        time: "Just now",
        amount,
        cost,
      },
      ...prev,
    ]);
  };

  const filtered =
    activeCategory === "all"
      ? carbonProjects
      : carbonProjects.filter((p) => p.category === activeCategory);

  const categoryLabels: Record<Category, string> = {
    all: "All Projects",
    forestry: "🌳 Forestry",
    solar: "☀️ Solar",
    agriculture: "🌾 Agriculture",
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 glow-primary">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <h1 className="font-display text-xl font-bold text-foreground">
              Carbon<span className="text-primary">Chain</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <PDFReportButton creditsBought={creditsBought} transactions={transactions} />
            <button
              onClick={() => setShowHistory(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-border bg-secondary/50 text-muted-foreground hover:text-card-foreground hover:border-primary/30 transition-all"
            >
              <History className="w-4 h-4" />
              Transactions
            </button>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Globe className="w-4 h-4" />
              <span className="font-mono">Polygon Testnet</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <EmissionsCard />
          <CreditsRequiredCard creditsBought={creditsBought} />
          <GreenScoreCard creditsBought={creditsBought} />
        </div>

        {/* Charts */}
        <div className="mb-10">
          <h2 className="font-display text-2xl font-bold text-foreground mb-5">
            Analytics
          </h2>
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <EmissionsChart />
            </div>
            <CategoryPieChart />
          </div>
        </div>

        {/* Marketplace */}
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-1">
              Marketplace
            </h2>
            <p className="text-muted-foreground text-sm">
              Browse verified offset projects · Prices in ₹ · On-chain verified
            </p>
          </div>

          {/* Filter Dropdown */}
          <div className="relative">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-border bg-secondary/50 text-muted-foreground hover:text-card-foreground hover:border-primary/30 transition-all"
            >
              <Filter className="w-4 h-4" />
              {categoryLabels[activeCategory]}
            </button>
            {filterOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-lg border border-border bg-card shadow-lg z-20">
                {(Object.keys(categoryLabels) as Category[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => {
                      setActiveCategory(key);
                      setFilterOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                      activeCategory === key
                        ? "bg-primary/15 text-primary font-semibold"
                        : "text-muted-foreground hover:bg-secondary hover:text-card-foreground"
                    } first:rounded-t-lg last:rounded-b-lg`}
                  >
                    {categoryLabels[key]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {filtered.map((project) => (
            <CarbonProjectCard key={project.id} project={project} onBuy={handleBuy} />
          ))}
        </div>
      </main>

      {/* Transaction History Modal */}
      <TransactionHistory
        transactions={transactions}
        open={showHistory}
        onClose={() => setShowHistory(false)}
      />
    </div>
  );
};

export default Index;
