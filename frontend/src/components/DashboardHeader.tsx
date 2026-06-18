import { motion } from "framer-motion";
import { Bot, Leaf, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { clearActiveCompanySession, getActiveCompanySession } from "@/lib/companySession";
import { ModeToggle } from "@/components/ModeToggle";

const DashboardHeader = () => {
  const navigate = useNavigate();
  const session = getActiveCompanySession();

  const handleLogout = () => {
    clearActiveCompanySession();
    navigate("/");
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex items-center justify-between py-8 text-foreground"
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
          {session
            ? `${session.companyName} tracking ${session.llmName}`
            : "Real-time Carbon Tracking for AI Systems"}
        </p>
      </div>
      <div className="flex items-center gap-4">
        <ModeToggle />
        <Button
          onClick={() => navigate("/ai-simulator")}
          variant="outline"
          className="border-primary/20 hover:bg-primary/10"
        >
          <Bot className="w-4 h-4 mr-2" />
          AI Simulator
        </Button>
        <Button
          onClick={() => navigate("/carbon-credits")}
          variant="outline"
          className="border-primary/20 hover:bg-primary/10"
        >
          <Leaf className="w-4 h-4 mr-2" />
          Carbon Credits
        </Button>
        <Button
          onClick={handleLogout}
          variant="outline"
          className="border-primary/20 hover:bg-primary/10"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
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
