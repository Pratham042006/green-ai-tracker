import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Leaf, ShoppingCart, TrendingUp, Calendar, Users as UsersIcon, MapPin, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { clearActiveCompanySession, getActiveCompanySession } from "@/lib/companySession";
import { fetchMarketplaceData, type MarketplaceData } from "@/lib/api";

interface EmissionLog {
  timestamp?: string;
  emissions_kg: number;
  user_id?: string;
  credits?: number;
}

const CarbonCredits = () => {
  const navigate = useNavigate();
  const [emissionLogs, setEmissionLogs] = useState<EmissionLog[]>([]);
  const [totalEmissions, setTotalEmissions] = useState(0);
  const [userEmissions, setUserEmissions] = useState<{ [key: string]: number }>({});
  const [companyLabel, setCompanyLabel] = useState("");
  const [estimatedCostInr, setEstimatedCostInr] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Carbon credit conversion: 1 credit = 1 gram CO2 = 0.001 kg CO2
  const CREDITS_PER_GRAM = 1;
  const KG_PER_GRAM = 0.001;

  useEffect(() => {
    const session = getActiveCompanySession();

    if (!session) {
      navigate("/");
      return;
    }

    setCompanyLabel(`${session.companyName} · ${session.llmName}`);

    const loadMarketplaceData = async () => {
      try {
        const data: MarketplaceData = await fetchMarketplaceData();
        setEmissionLogs(data.emission_logs);
        setTotalEmissions(data.total_emissions_kg);
        setUserEmissions(data.user_emissions);
        setEstimatedCostInr(data.estimated_cost_inr);
        setError("");
      } catch {
        setError("Unable to load carbon credit data from the backend.");
      } finally {
        setLoading(false);
      }
    };

    loadMarketplaceData();
  }, [navigate]);

  const handleLogout = () => {
    clearActiveCompanySession();
    navigate("/");
  };

  const totalGrams = totalEmissions / KG_PER_GRAM;
  const creditsNeeded = totalGrams * CREDITS_PER_GRAM;

  const INTENSITY_G_PER_KWH = {
    india: 708,
    california: 200,
  };

  const energyKwh = totalEmissions > 0
    ? (totalEmissions * 1000) / INTENSITY_G_PER_KWH.india
    : 0;
  const emissionsIfCalifornia = (energyKwh * INTENSITY_G_PER_KWH.california) / 1000;
  const savingsKg = Math.max(0, totalEmissions - emissionsIfCalifornia);
  const savingsGrams = savingsKg / KG_PER_GRAM;

  const userEntries = Object.entries(userEmissions).map(([user, emissions_kg]) => ({
    user,
    emissions_kg,
    grams: emissions_kg / KG_PER_GRAM,
    credits: (emissions_kg / KG_PER_GRAM) * CREDITS_PER_GRAM,
  })).sort((a, b) => b.emissions_kg - a.emissions_kg);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="mb-4 flex items-center gap-3">
            <Button
              onClick={() => navigate("/dashboard")}
              variant="ghost"
            >
              ← Back to Dashboard
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-primary/20 hover:bg-primary/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
          
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Carbon Credits</h1>
          </div>
          <p className="text-muted-foreground ml-[60px]">
            {companyLabel || "Track your emissions and offset your carbon footprint"}
          </p>
        </motion.div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card p-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Total Emissions</h3>
            </div>
            <p className="text-3xl font-bold">
              {totalGrams.toFixed(6)} g
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {totalEmissions.toExponential(3)} kg CO₂
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card p-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <Leaf className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Credits Required</h3>
            </div>
            <p className="text-3xl font-bold">
              {creditsNeeded.toFixed(6)}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              1 gram = 1 credit
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card p-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <ShoppingCart className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Estimated Cost</h3>
            </div>
            <p className="text-3xl font-bold">
              ₹{estimatedCostInr.toFixed(2)}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              From backend marketplace pricing
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card p-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <MapPin className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">India vs California</h3>
            </div>
            <p className="text-3xl font-bold">
              {savingsGrams.toFixed(6)} g
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              CO₂ saved if run in California
            </p>
            <p className="text-xs text-muted-foreground">
              Assumes India 708 gCO₂/kWh, CA 200 gCO₂/kWh
            </p>
          </motion.div>
        </div>

        {/* Emission Logs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card p-6 mb-8"
        >
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Emission History
          </h2>
          {error && (
            <p className="text-sm text-destructive text-center py-4">{error}</p>
          )}
          
          <div className="space-y-3">
            {loading ? (
              <p className="text-muted-foreground text-center py-8">
                Loading emission history...
              </p>
            ) : emissionLogs.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No emission logs yet. Run an AI model to start tracking!
              </p>
            ) : (
              emissionLogs.map((log, idx) => {
                const grams = log.emissions_kg / KG_PER_GRAM;
                const credits = log.credits ?? grams * CREDITS_PER_GRAM;
                
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + idx * 0.05 }}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Leaf className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">
                          {log.user_id ? `User: ${log.user_id}` : "Anonymous"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {log.timestamp || "No timestamp available"}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-semibold">
                        {grams.toFixed(6)} g
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {credits.toFixed(6)} credits
                      </p>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </motion.div>

        {/* User Breakdown */}
        {userEntries.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="card p-6 mb-8"
          >
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <UsersIcon className="w-5 h-5" />
              Emissions by User
            </h2>
            
            <div className="space-y-3">
              {userEntries.map(({ user, grams, credits, emissions_kg }, idx) => (
                <div
                  key={user}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg text-muted-foreground w-6">
                      #{idx + 1}
                    </span>
                    <div>
                      <p className="font-medium">{user}</p>
                      <p className="text-xs text-muted-foreground">
                        {emissions_kg.toExponential(3)} kg CO₂
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-semibold">
                      {grams.toFixed(6)} g
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {credits.toFixed(6)} credits
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Marketplace Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center"
        >
          <Button
            size="lg"
            className="h-14 px-8 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow-green"
            onClick={() => navigate("/marketplace")}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Go to Carbon Credit Marketplace
          </Button>
        </motion.div>

        <p className="text-center text-sm text-muted-foreground mt-4">
          Powered by Green AI Exchange
        </p>
      </div>
    </div>
  );
};

export default CarbonCredits;
