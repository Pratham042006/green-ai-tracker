import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Bot, Loader2, Send, Sparkles, User2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { clearActiveCompanySession, getActiveCompanySession } from "@/lib/companySession";
import { runAIChat, type RunAIResponse } from "@/lib/api";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  emissionsKg?: number;
}

const AI_SIMULATOR_USERNAME_KEY = "aiSimulatorUsername";

const AISimulator = () => {
  const navigate = useNavigate();
  const endRef = useRef<HTMLDivElement | null>(null);
  const [username, setUsername] = useState("");
  const [task, setTask] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Welcome to the AI Simulator. Enter a username and send a prompt to trigger backend tracking.",
    },
  ]);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const session = getActiveCompanySession();

    if (!session) {
      navigate("/");
      return;
    }

    const storedUsername = localStorage.getItem(AI_SIMULATOR_USERNAME_KEY);
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, [navigate]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, processing]);

  const handleLogout = () => {
    clearActiveCompanySession();
    navigate("/");
  };

  const handleSubmit = async (event?: FormEvent) => {
    event?.preventDefault();

    const trimmedUser = username.trim();
    const trimmedTask = task.trim();

    if (!trimmedUser) {
      setError("Please enter a username before sending a message.");
      return;
    }

    if (!trimmedTask) {
      setError("Please enter a prompt to simulate the AI run.");
      return;
    }

    localStorage.setItem(AI_SIMULATOR_USERNAME_KEY, trimmedUser);

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmedTask,
    };

    setMessages((prev) => [...prev, userMessage]);
    setTask("");
    setProcessing(true);
    setError("");

    try {
      const response: RunAIResponse = await runAIChat(trimmedUser, trimmedTask);
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: response.message,
        emissionsKg: response.tracking.emissions_kg,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      setError("Unable to process the AI request. Please make sure the backend is running.");
    } finally {
      setProcessing(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSubmit();
    }
  };

  const session = getActiveCompanySession();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.16),_transparent_30%),linear-gradient(180deg,#060b09_0%,#0a120f_38%,#0c1311_100%)] text-foreground">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-6">
        <div className="mb-6 flex items-center justify-between rounded-2xl border border-white/5 bg-black/20 px-5 py-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">AI Simulator</h1>
              <p className="text-sm text-muted-foreground">
                {session ? `${session.companyName} · ${session.llmName}` : "LLM chat simulation"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="border-primary/20 hover:bg-primary/10" onClick={() => navigate("/dashboard")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Dashboard
            </Button>
            <Button variant="outline" className="border-primary/20 hover:bg-primary/10" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>

        <div className="mb-4 rounded-2xl border border-white/5 bg-card/70 p-4 backdrop-blur">
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <User2 className="h-4 w-4 text-primary" />
            Username
          </label>
          <Input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Enter username"
            className="h-11 border-white/10 bg-black/20"
          />
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[28px] border border-white/5 bg-card/80 shadow-2xl shadow-black/30 backdrop-blur">
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-3xl px-4 py-3 ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                      : "border border-white/5 bg-black/20 text-foreground"
                  }`}
                >
                  <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {message.role === "user" ? <User2 className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5 text-primary" />}
                    <span>{message.role === "user" ? username || "User" : "AI"}</span>
                  </div>
                  <p className="whitespace-pre-wrap text-sm leading-6">{message.content}</p>
                  {message.emissionsKg !== undefined && (
                    <p className="mt-3 text-xs text-primary">
                      Emissions generated: {message.emissionsKg.toFixed(6)} kg CO₂
                    </p>
                  )}
                </div>
              </motion.div>
            ))}

            {processing && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="rounded-3xl border border-white/5 bg-black/20 px-4 py-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    Processing...
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={(event) => void handleSubmit(event)} className="border-t border-white/5 bg-black/10 p-4">
            {error && <p className="mb-3 text-sm text-destructive">{error}</p>}
            <div className="flex items-end gap-3">
              <Textarea
                value={task}
                onChange={(event) => setTask(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask the AI simulator anything..."
                className="min-h-[64px] resize-none rounded-2xl border-white/10 bg-black/20 px-4 py-3"
              />
              <Button
                type="submit"
                disabled={processing}
                className="h-14 rounded-2xl px-5 text-sm font-semibold glow-green"
              >
                {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                Send
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AISimulator;
