import { Leaf } from "lucide-react";

interface CreditsRequiredCardProps {
  creditsBought: number;
  totalEmissionsKg: number;
}

const CreditsRequiredCard = ({ creditsBought, totalEmissionsKg }: CreditsRequiredCardProps) => {
  const totalEmissionsGrams = totalEmissionsKg * 1000;
  const totalOffsetGrams = creditsBought;
  const remainingGrams = Math.max(0, totalEmissionsGrams - totalOffsetGrams);
  const totalOffsetKg = totalOffsetGrams / 1000;

  return (
    <div className="rounded-xl border border-border bg-card p-6 glow-border">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <Leaf className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-display font-semibold text-card-foreground">Offset Status</h3>
      </div>
      <p className="font-mono text-4xl font-bold text-primary mb-1">
        {remainingGrams.toFixed(1)}{" "}
        <span className="text-lg text-muted-foreground">g remaining</span>
      </p>
      <p className="text-sm text-muted-foreground">
        ~{Math.ceil(remainingGrams)} credits needed to go net-zero
      </p>
      {creditsBought > 0 && (
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-primary">
            ✓ {creditsBought} credit{creditsBought !== 1 ? "s" : ""} bought
          </span>
          <span className="text-muted-foreground font-mono">
            -{totalOffsetKg.toFixed(1)} kg offset
          </span>
        </div>
      )}
      {remainingGrams <= 0 && (
        <div className="mt-3 text-sm text-primary font-semibold">
          🎉 Net-Zero achieved!
        </div>
      )}
    </div>
  );
};

export default CreditsRequiredCard;
