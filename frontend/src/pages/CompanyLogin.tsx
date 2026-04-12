import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Cpu, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { ModeToggle } from "@/components/ModeToggle";

const CompanyLogin = () => {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState("");
  const [llmName, setLlmName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedCompany = companyName.trim();
    const trimmedLlm = llmName.trim();

    if (!trimmedCompany || !trimmedLlm) {
      setError("Please enter both company name and LLM name.");
      return;
    }

    localStorage.setItem("companyName", trimmedCompany);
    localStorage.setItem("llmName", trimmedLlm);
    setError("");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative">
      <div className="absolute top-4 right-4">
        <ModeToggle />
      </div>
      <div className="w-full max-w-lg px-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              Company Login
            </h1>
          </div>
          <p className="text-muted-foreground">
            Enter your company and LLM details to start tracking emissions.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-2xl p-8 space-y-6 w-full max-w-sm mx-auto"
        >
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Building2 className="w-4 h-4 text-primary" />
              Company Name
            </label>
            <Input
              type="text"
              placeholder="e.g. OpenAI"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Cpu className="w-4 h-4 text-primary" />
              LLM Name
            </label>
            <Input
              type="text"
              placeholder="e.g. GPT-4"
              value={llmName}
              onChange={(e) => setLlmName(e.target.value)}
              className="h-11"
            />
          </div>

          {error && (
            <p className="text-sm text-destructive">
              {error}
            </p>
          )}

          <Button
            type="submit"
            className="w-full h-11 text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow-green"
          >
            Continue to Dashboard
          </Button>
        </motion.form>
      </div>
    </div>
  );
};

export default CompanyLogin;
