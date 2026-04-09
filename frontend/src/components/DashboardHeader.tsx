import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const DashboardHeader = () => {
  const navigate = useNavigate();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex items-center justify-between py-8"
    >
      <div>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Leaf className="w-5 h-5 text-primary" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Green AI Dashboard
          </h1>
        </div>
        <p className="text-muted-foreground text-sm ml-[52px]">
          Real-time Carbon Tracking for AI Systems
        </p>
      </div>
      <div className="flex items-center gap-4">
        <Button
          onClick={() => navigate("/carbon-credits")}
          variant="outline"
          className="border-primary/20 hover:bg-primary/10"
        >
          <Leaf className="w-4 h-4 mr-2" />
          Carbon Credits
        </Button>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          System Online
        </div>
      </div>
    </motion.header>
  );
};

export default DashboardHeader;
