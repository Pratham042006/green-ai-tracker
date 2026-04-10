import { X } from "lucide-react";

export type Transaction = {
  hash: string;
  action: string;
  co2: string;
  time: string;
  amount?: number;
  cost?: string;
};

const TransactionHistory = ({
  transactions,
  open,
  onClose,
}: {
  transactions: Transaction[];
  open: boolean;
  onClose: () => void;
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[80vh] rounded-xl border border-border bg-card p-6 mx-4 overflow-hidden flex flex-col glow-border">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display text-xl font-bold text-card-foreground">
            Transaction History
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-card-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="overflow-y-auto space-y-3 flex-1">
          {transactions.length === 0 ? (
            <p className="text-muted-foreground text-center py-10">No transactions yet</p>
          ) : (
            transactions.map((tx, i) => (
              <div
                key={`${tx.hash}-${i}`}
                className="flex items-center justify-between py-3 px-4 rounded-lg bg-secondary/30 border border-border/50"
              >
                <div>
                  <p className="text-sm font-medium text-card-foreground">{tx.action}</p>
                  <p className="font-mono text-xs text-muted-foreground">{tx.hash}</p>
                  {tx.cost && (
                    <p className="text-xs text-muted-foreground mt-0.5">Cost: {tx.cost}</p>
                  )}
                </div>
                <div className="text-right">
                  <p
                    className={`font-mono text-sm font-semibold ${
                      tx.co2.startsWith("-") ? "text-primary" : "text-destructive"
                    }`}
                  >
                    {tx.co2}
                  </p>
                  <p className="text-xs text-muted-foreground">{tx.time}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionHistory;
