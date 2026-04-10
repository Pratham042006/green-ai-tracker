import { useState } from "react";
import { ShieldCheck, MapPin, Building2, Minus, Plus } from "lucide-react";
import { toast } from "sonner";

export type CarbonProject = {
  id: string;
  name: string;
  category: "forestry" | "solar" | "agriculture";
  emoji: string;
  location: string;
  seller: string;
  description: string;
  pricePerCredit: number;
  verified: boolean;
  co2PerCredit: string;
};

const CarbonProjectCard = ({
  project,
  onBuy,
}: {
  project: CarbonProject;
  onBuy: (n: number, project: CarbonProject) => void;
}) => {
  const [qty, setQty] = useState(1);

  const handleBuy = () => {
    onBuy(qty, project);
    toast.success(
      `${qty} credit${qty !== 1 ? "s" : ""} purchased from ${project.name} 🌱`,
      { description: `Offset: ${qty} × ${project.co2PerCredit} CO₂ · Verified on-chain` }
    );
  };

  const categoryColor: Record<string, string> = {
    forestry: "bg-primary/15 text-primary",
    solar: "bg-yellow-500/15 text-yellow-400",
    agriculture: "bg-orange-500/15 text-orange-400",
  };

  const totalPrice = qty * project.pricePerCredit;

  return (
    <div className="rounded-xl border border-border bg-card p-5 glow-border flex flex-col gap-4 transition-all hover:border-primary/50">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{project.emoji}</span>
          <div>
            <h4 className="font-display font-semibold text-card-foreground leading-tight">
              {project.name}
            </h4>
            <p className="text-xs text-muted-foreground mt-0.5">{project.description}</p>
          </div>
        </div>
        <span
          className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full ${categoryColor[project.category]}`}
        >
          {project.category}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <MapPin className="w-3.5 h-3.5" />
          <span>{project.location}</span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Building2 className="w-3.5 h-3.5" />
          <span>{project.seller}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        {project.verified && (
          <div className="flex items-center gap-1.5 text-xs text-primary font-medium">
            <ShieldCheck className="w-4 h-4" />
            Verified on Blockchain
          </div>
        )}
        <div className="text-right">
          <span className="font-mono font-bold text-primary text-lg">
            ₹{project.pricePerCredit}
          </span>
          <span className="text-xs text-muted-foreground"> / credit</span>
        </div>
      </div>

      {/* Quantity selector */}
      <div className="flex items-center gap-3">
        <div className="flex items-center border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-3 py-2 text-muted-foreground hover:bg-secondary hover:text-card-foreground transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="px-4 py-2 font-mono font-semibold text-card-foreground min-w-[3rem] text-center border-x border-border">
            {qty}
          </span>
          <button
            onClick={() => setQty((q) => Math.min(100, q + 1))}
            className="px-3 py-2 text-muted-foreground hover:bg-secondary hover:text-card-foreground transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <button
          onClick={handleBuy}
          className="flex-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
        >
          Buy {qty} Credit{qty !== 1 ? "s" : ""} — ₹{totalPrice.toLocaleString("en-IN")}
        </button>
      </div>
    </div>
  );
};

export default CarbonProjectCard;
