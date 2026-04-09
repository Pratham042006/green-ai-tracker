import { motion } from "framer-motion";
import { Trophy, Zap } from "lucide-react";

interface LeaderboardEntry {
  model: string;
  emissions: number;
  region: string;
}

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

const Leaderboard = ({ entries }: LeaderboardProps) => {
  const sorted = [...entries].sort((a, b) => a.emissions - b.emissions);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="card-elevated p-5"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Trophy className="w-4 h-4 text-primary" />
        </div>
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Efficiency Ranking
        </span>
      </div>

      {sorted.length === 0 ? (
        <p className="text-sm text-muted-foreground">Run a model to see rankings.</p>
      ) : (
        <div className="space-y-3">
          {sorted.map((entry, i) => (
            <div
              key={i}
              className={`flex items-center justify-between p-3 rounded-lg ${
                i === 0 ? "bg-primary/5 border border-primary/20" : "bg-secondary/30"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-muted-foreground w-6">
                  #{i + 1}
                </span>
                {i === 0 && <Zap className="w-4 h-4 text-primary" />}
                <div>
                  <p className="text-sm font-medium text-foreground">{entry.model}</p>
                  <p className="text-xs text-muted-foreground">{entry.region}</p>
                </div>
              </div>
              <span className="text-xs font-mono text-muted-foreground">
                {entry.emissions.toExponential(3)} kg
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default Leaderboard;
