import { Leaf } from "lucide-react";

const CreditsRequiredCard = ({ creditsBought }: { creditsBought: number }) => {
  const totalEmissions = 47.3;
  const offsetPerCredit = 1.0;
  const totalOffset = creditsBought * offsetPerCredit;
  const remaining = Math.max(0, totalEmissions - totalOffset);

  return (
    <div className="rounded-xl border border-border bg-card p-6 glow-border">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <Leaf className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-display font-semibold text-card-foreground">Offset Status</h3>
      </div>
      <p className="font-mono text-4xl font-bold text-primary mb-1">
        {remaining.toFixed(1)}{" "}
        <span className="text-lg text-muted-foreground">kg remaining</span>
      </p>
      <p className="text-sm text-muted-foreground">
        ~{Math.ceil(remaining)} credits needed to go net-zero
      </p>
      {creditsBought > 0 && (
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-primary">
            ✓ {creditsBought} credit{creditsBought !== 1 ? "s" : ""} bought
          </span>
          <span className="text-muted-foreground font-mono">
            -{totalOffset.toFixed(1)} kg offset
          </span>
        </div>
      )}
      {remaining <= 0 && (
        <div className="mt-3 text-sm text-primary font-semibold">
          🎉 Net-Zero achieved!
        </div>
      )}
    </div>
  );
};

export default CreditsRequiredCard;
