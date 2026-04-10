import { Activity } from "lucide-react";

const EmissionsCard = () => (
  <div className="rounded-xl border border-border bg-card p-6 glow-border">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 rounded-lg bg-destructive/10">
        <Activity className="w-5 h-5 text-destructive" />
      </div>
      <h3 className="font-display font-semibold text-card-foreground">Total Emissions</h3>
    </div>
    <p className="font-mono text-4xl font-bold text-card-foreground mb-1">
      47.3 <span className="text-lg text-muted-foreground">kg CO₂</span>
    </p>
    <p className="text-sm text-muted-foreground">From 12 AI training jobs this month</p>
  </div>
);

export default EmissionsCard;
