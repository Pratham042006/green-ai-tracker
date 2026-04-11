import { Award } from "lucide-react";

interface GreenScoreCardProps {
  creditsBought: number;
  totalCreditsNeeded: number;
}

const GreenScoreCard = ({ creditsBought, totalCreditsNeeded }: GreenScoreCardProps) => {
  const offsetCoverage = totalCreditsNeeded > 0
    ? Math.min(1, creditsBought / totalCreditsNeeded)
    : 1;
  const score = Math.round(40 + offsetCoverage * 60);
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="rounded-xl border border-border bg-card p-6 glow-border flex flex-col items-center">
      <div className="flex items-center gap-3 mb-4 self-start">
        <div className="p-2 rounded-lg bg-primary/10">
          <Award className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-display font-semibold text-card-foreground">Green AI Score</h3>
      </div>
      <div className="relative w-32 h-32 mb-3">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" strokeWidth="6" className="stroke-secondary" />
          <circle
            cx="50" cy="50" r="45" fill="none" strokeWidth="6"
            className="stroke-primary transition-all duration-700"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-3xl font-bold text-primary">{score}</span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground text-center">
        {score >= 90 ? "Excellent! 🌟" : score >= 75 ? "Good progress 🌱" : "Room to improve 💡"}
      </p>
    </div>
  );
};

export default GreenScoreCard;
