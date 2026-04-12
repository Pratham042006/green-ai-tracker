import { Activity } from "lucide-react";

interface EmissionsCardProps {
  totalEmissionsKg: number;
  runCount: number;
}

const EmissionsCard = ({ totalEmissionsKg, runCount }: EmissionsCardProps) => {
  const totalEmissionsGrams = totalEmissionsKg * 1000;

  return (
    <div className="rounded-xl border border-border bg-card p-6 glow-border">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-destructive/10">
          <Activity className="w-5 h-5 text-destructive" />
        </div>
        <h3 className="font-display font-semibold text-card-foreground">Total Emissions</h3>
      </div>
      <p className="font-mono text-4xl font-bold text-card-foreground mb-1">
        {totalEmissionsGrams.toFixed(3)} <span className="text-lg text-muted-foreground">g CO₂</span>
      </p>
      <p className="text-sm text-muted-foreground">
        {totalEmissionsKg.toExponential(3)} kg CO₂ across {runCount} tracked AI run{runCount !== 1 ? "s" : ""}
      </p>
    </div>
  );
};

export default EmissionsCard;
