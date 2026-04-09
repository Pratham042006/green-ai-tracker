import { motion } from "framer-motion";

interface GreenScoreProps {
  emissions: number;
}

const GreenScore = ({ emissions }: GreenScoreProps) => {
  const score = emissions > 0 ? Math.min(1 / emissions, 999999) : 0;
  const displayScore = score > 1000 ? score.toExponential(2) : score.toFixed(1);

  const getScoreColor = () => {
    if (emissions < 0.00005) return "text-primary";
    if (emissions < 0.001) return "text-score-amber";
    return "text-score-red";
  };

  const getScoreLabel = () => {
    if (emissions < 0.00005) return "Excellent";
    if (emissions < 0.001) return "Moderate";
    return "Needs Improvement";
  };

  const getBgGlow = () => {
    if (emissions < 0.00005) return "glow-green-strong";
    return "";
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className={`card-elevated p-8 flex flex-col items-center justify-center text-center ${getBgGlow()}`}
    >
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">
        🌱 Green AI Score
      </span>
      <span className={`text-5xl font-bold font-mono ${getScoreColor()}`}>
        {displayScore}
      </span>
      <span className={`text-sm font-medium mt-3 ${getScoreColor()}`}>
        {getScoreLabel()}
      </span>
      <p className="text-xs text-muted-foreground mt-2">
        Score = 1 / emissions (higher is greener)
      </p>
    </motion.div>
  );
};

export default GreenScore;
