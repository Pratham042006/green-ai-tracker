import { motion } from "framer-motion";
import { Link, ShieldCheck } from "lucide-react";

interface BlockchainStatusProps {
  logged: boolean;
  txHash?: string;
}

const BlockchainStatus = ({ logged, txHash }: BlockchainStatusProps) => {
  const hash = txHash || "0x" + Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join("") + "...";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="card-elevated p-5"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Link className="w-4 h-4 text-primary" />
        </div>
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Blockchain Ledger
        </span>
      </div>

      {logged ? (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary">Logged on Blockchain</span>
          </div>
          <div className="bg-secondary/50 rounded-lg p-3">
            <p className="text-xs text-muted-foreground mb-1">Transaction Hash</p>
            <p className="text-xs font-mono text-foreground break-all">{hash}</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>Network: Local Hardhat</span>
            <span>Block: #{Math.floor(Math.random() * 100) + 1}</span>
          </div>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">No emissions logged yet.</p>
      )}
    </motion.div>
  );
};

export default BlockchainStatus;
