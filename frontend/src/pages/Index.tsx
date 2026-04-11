import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Cpu, MapPin, Clock, CloudRain, Loader2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DashboardHeader from "@/components/DashboardHeader";
import MetricCard from "@/components/MetricCard";
import GreenScore from "@/components/GreenScore";
import EmissionsChart from "@/components/EmissionsChart";
import BlockchainStatus from "@/components/BlockchainStatus";
import Leaderboard from "@/components/Leaderboard";
import { useNavigate } from "react-router-dom";
import { getActiveCompanySession } from "@/lib/companySession";

interface TrackResult {
  user_id?: string;
  emissions_kg: number;
  total_emissions: number;
  users: { [key: string]: number };
  // Legacy fields for demo data
  model_id?: string;
  region?: string;
  timestamp?: string;
}

const Index = () => {
  const navigate = useNavigate();
  const [results, setResults] = useState<TrackResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [blockchainLogged, setBlockchainLogged] = useState(true);
  const [userId, setUserId] = useState("");
  const [companyKey, setCompanyKey] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState<string | null>(null);
  const [llmName, setLlmName] = useState<string | null>(null);

  useEffect(() => {
    const session = getActiveCompanySession();

    if (!session) {
      navigate("/");
      return;
    }

    setCompanyKey(session.key);
    setCompanyName(session.companyName);
    setLlmName(session.llmName);

    const storedResults = JSON.parse(localStorage.getItem(`company:${session.key}:results`) || "[]");
    setResults(storedResults);
  }, [navigate]);

  const latestResult = results[results.length - 1] ?? null;

  const persistResult = useCallback((data: TrackResult) => {
    if (!companyKey) {
      return;
    }

    setResults((prev) => {
      const updated = [...prev, data];
      localStorage.setItem(`company:${companyKey}:results`, JSON.stringify(updated));
      return updated;
    });

    const emissionLog = {
      timestamp: data.timestamp || new Date().toISOString().replace("T", " ").slice(0, 19),
      emissions_kg: data.emissions_kg,
      user_id: data.user_id,
      total_emissions: data.total_emissions,
    };

    const existingLogs = JSON.parse(localStorage.getItem(`company:${companyKey}:emissionLogs`) || "[]");
    existingLogs.push(emissionLog);
    localStorage.setItem(`company:${companyKey}:emissionLogs`, JSON.stringify(existingLogs));
    localStorage.setItem(`company:${companyKey}:totalEmissions`, data.total_emissions.toString());
    localStorage.setItem(`company:${companyKey}:userEmissions`, JSON.stringify(data.users));
  }, [companyKey]);

  const handleRunModel = useCallback(async () => {
    if (!companyKey) {
      return;
    }

    setLoading(true);
    try {
      const url = userId 
        ? `http://127.0.0.1:8000/track?company_name=${encodeURIComponent(companyName ?? "")}&llm_name=${encodeURIComponent(llmName ?? "")}&user_id=${encodeURIComponent(userId)}`
        : `http://127.0.0.1:8000/track?company_name=${encodeURIComponent(companyName ?? "")}&llm_name=${encodeURIComponent(llmName ?? "")}`;
      const res = await fetch(url);
      const data = await res.json();
      persistResult(data);
      setBlockchainLogged(true);
    } catch {
      // Demo fallback: simulate a new result
      const simulated: TrackResult = {
        user_id: userId || undefined,
        emissions_kg: parseFloat((Math.random() * 0.0001).toFixed(8)),
        total_emissions: parseFloat((Math.random() * 0.001).toFixed(8)),
        users: userId ? { [userId]: parseFloat((Math.random() * 0.0005).toFixed(8)) } : {},
        model_id: "pytorch-timed",
        region: ["IN", "CA", "US", "DE"][Math.floor(Math.random() * 4)],
        timestamp: new Date().toISOString().replace("T", " ").slice(0, 19),
      };
      persistResult(simulated);
      setBlockchainLogged(true);
    } finally {
      setLoading(false);
    }
  }, [companyKey, companyName, llmName, persistResult, userId]);

  const chartData = results.map((r, i) => ({
    name: `Run ${i + 1}`,
    emissions: r.emissions_kg,
  }));

  const leaderboardEntries = results.map((r) => ({
    model: r.model_id || r.user_id || "pytorch-timed",
    emissions: r.emissions_kg,
    region: r.region || "IN",
  }));

  // Get all unique users from the latest result
  const allUsers = latestResult?.users || {};
  const userEntries = Object.entries(allUsers).map(([user, emissions]) => ({
    user,
    emissions,
  })).sort((a, b) => b.emissions - a.emissions);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <DashboardHeader />

        {/* User Input + Run Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 space-y-4"
        >
          <div className="flex gap-3 max-w-md">
            <Input
              type="text"
              placeholder="Enter User ID (optional)"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="h-12"
            />
          </div>
          <Button
            onClick={handleRunModel}
            disabled={loading}
            className="h-12 px-8 text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow-green transition-all"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Running Model…
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Run AI Model
              </>
            )}
          </Button>
        </motion.div>

        <AnimatePresence mode="wait">
          {latestResult && (
            <motion.div
              key="dashboard-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6 pb-12"
            >
              {/* Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {latestResult.user_id && (
                  <MetricCard
                    label="User ID"
                    value={latestResult.user_id}
                    icon={Users}
                    delay={0.1}
                  />
                )}
                <MetricCard
                  label="CO₂ Emissions (This Run)"
                  value={`${latestResult.emissions_kg.toExponential(3)} kg`}
                  icon={CloudRain}
                  delay={0.15}
                />
                <MetricCard
                  label="Total Emissions"
                  value={`${latestResult.total_emissions.toExponential(3)} kg`}
                  icon={CloudRain}
                  delay={0.2}
                />
                {latestResult.user_id && latestResult.users[latestResult.user_id] && (
                  <MetricCard
                    label="Your Total"
                    value={`${latestResult.users[latestResult.user_id].toExponential(3)} kg`}
                    icon={Users}
                    delay={0.25}
                  />
                )}
                {latestResult.model_id && (
                  <MetricCard
                    label="Model ID"
                    value={latestResult.model_id}
                    icon={Cpu}
                    delay={0.1}
                  />
                )}
                {latestResult.region && (
                  <MetricCard
                    label="Region"
                    value={latestResult.region}
                    icon={MapPin}
                    delay={0.2}
                  />
                )}
                {latestResult.timestamp && (
                  <MetricCard
                    label="Timestamp"
                    value={latestResult.timestamp}
                    icon={Clock}
                    delay={0.25}
                  />
                )}
              </div>

              {/* Score + Blockchain */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <GreenScore emissions={latestResult.emissions_kg} />
                <BlockchainStatus logged={blockchainLogged} />
              </div>

              {/* Chart */}
              <EmissionsChart data={chartData} />

              {/* User Leaderboard */}
              {userEntries.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card p-6"
                >
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    User Emissions Leaderboard
                  </h3>
                  <div className="space-y-3">
                    {userEntries.map(({ user, emissions }, idx) => (
                      <div
                        key={user}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-lg text-muted-foreground w-6">
                            #{idx + 1}
                          </span>
                          <span className="font-medium">{user}</span>
                        </div>
                        <span className="text-sm font-mono text-muted-foreground">
                          {emissions.toExponential(3)} kg CO₂
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Leaderboard */}
              <Leaderboard entries={leaderboardEntries} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Index;
