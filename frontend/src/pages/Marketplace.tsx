import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Globe, History, Filter, ArrowLeft, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { fetchMarketplaceData, type MarketplaceData } from "@/lib/api";
import { getActiveCompanySession } from "@/lib/companySession";

type Category = "all" | "forestry" | "solar" | "agriculture";

const Index = () => {
  const navigate = useNavigate();
  const [creditsBought, setCreditsBought] = useState(0);
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [showHistory, setShowHistory] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [marketplaceData, setMarketplaceData] = useState<MarketplaceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const loadMarketplaceData = async () => {
      try {
        if (!getActiveCompanySession()) {
          navigate("/");
          return;
        }

        const data = await fetchMarketplaceData();
        setMarketplaceData(data);
        setTransactions(
          data.emission_logs.map((log, index) => ({
            hash: log.tx_hash || `run-${index + 1}`,
            action: log.user_id ? `Run logged for ${log.user_id}` : "Anonymous run logged",
            co2: `${(log.emissions_kg * 1000).toFixed(3)} g`,
            time: log.timestamp || "Recorded on backend",
          })).reverse(),
        );
      } catch (error) {
        console.error("Error fetching marketplace data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadMarketplaceData();
  }, [navigate]);

  const handleBuy = (amount: number, project: CarbonProject) => {
    setCreditsBought((p) => p + amount);
    const hash = `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`;
    const cost = `₹${(amount * project.pricePerCredit).toLocaleString("en-IN")}`;
    setTransactions((prev) => [
      {
        hash,
        action: `Bought ${amount} from ${project.name.split(" ").slice(0, 2).join(" ")}`,
        co2: `-${amount.toFixed(1)} g`,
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

  const analyticsData = marketplaceData?.emission_logs.map((log, index) => ({
    name: `Run ${index + 1}`,
    emissions: log.emissions_kg * 1000,
    offset: 0,
  })) || [];

  const categoryData = filtered.map((project) => ({
    name: project.category[0].toUpperCase() + project.category.slice(1),
    value: project.availableCredits,
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate("/carbon-credits")}
              variant="ghost"
              size="icon"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary" />
              </div>
              <h1 className="font-display text-sm font-bold text-foreground">
                Green <span className="text-primary">AI Marketplace</span>
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <PDFReportButton
              creditsBought={creditsBought}
              transactions={transactions}
              marketplaceData={marketplaceData}
            />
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
        {/* Stats - Now showing real data from backend */}
        {loading ? (
          <div className="text-center text-muted-foreground py-20">
            Loading marketplace data...
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              <EmissionsCard
                totalEmissionsKg={marketplaceData?.total_emissions_kg ?? 0}
                runCount={marketplaceData?.emission_logs.length ?? 0}
              />
              <CreditsRequiredCard
                creditsBought={creditsBought}
                totalEmissionsKg={marketplaceData?.total_emissions_kg ?? 0}
              />
              <GreenScoreCard
                creditsBought={creditsBought}
                totalCreditsNeeded={marketplaceData?.total_credits ?? 0}
              />
            </div>

            {/* Real Data Summary */}
            {marketplaceData && (
              <div className="grid md:grid-cols-4 gap-4 mb-10 p-4 rounded-lg bg-card border border-border">
                <div>
                  <p className="text-sm text-muted-foreground">Total Emissions</p>
                  <p className="text-lg font-bold">{(marketplaceData.total_emissions_kg * 1000).toFixed(3)} g</p>
                  <p className="text-xs text-muted-foreground">{marketplaceData.total_emissions_kg.toExponential(3)} kg CO₂</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Credits Needed</p>
                  <p className="text-lg font-bold">{Math.round(marketplaceData.total_credits).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Est. Cost</p>
                  <p className="text-lg font-bold">₹{Math.round(marketplaceData.estimated_cost_inr).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                  <p className="text-lg font-bold">{marketplaceData.user_count}</p>
                </div>
              </div>
            )}

            {/* Charts */}
            <div className="mb-10">
              <h2 className="font-display text-2xl font-bold text-foreground mb-5">
                Analytics
              </h2>
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <EmissionsChart data={analyticsData} />
                </div>
                <CategoryPieChart data={categoryData} />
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
          </>
        )}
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
