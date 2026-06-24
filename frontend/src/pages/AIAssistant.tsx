import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import PageTransition from "@/components/PageTransition";
import { Bot, Send, Sparkles, FileText, PenLine, Languages, Lightbulb } from "lucide-react";
import { useState } from "react";

const suggestions = [
  { icon: FileText, label: "Summarize a document", description: "Get key points from any document" },
  { icon: PenLine, label: "Rewrite content", description: "Improve tone, clarity, or style" },
  { icon: Languages, label: "Translate document", description: "Convert to any language instantly" },
  { icon: Lightbulb, label: "Generate ideas", description: "Brainstorm content or structure" },
];

const AIAssistant = () => {
  const [message, setMessage] = useState("");

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      <div className="flex-1 ml-60 flex flex-col">
        <DashboardHeader />
        <PageTransition>
          <main className="flex-1 px-8 py-8 max-w-3xl mx-auto w-full flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)]">
            <div className="flex flex-col items-center text-center mb-10">
              <div className="w-16 h-16 rounded-2xl bg-sidebar-accent flex items-center justify-center mb-5">
                <Bot className="w-8 h-8 text-primary" strokeWidth={1.5} />
              </div>
              <h1 className="text-2xl font-semibold text-foreground mb-2">AI Assistant</h1>
              <p className="text-sm text-muted-foreground max-w-md">
                Your intelligent document companion. Ask me to write, edit, summarize, translate, or analyze any document.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full max-w-lg mb-8">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-2xl border border-border bg-card hover:shadow-card transition-all duration-200 text-left"
                >
                  <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center shrink-0 mt-0.5">
                    <s.icon className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{s.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{s.description}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="w-full max-w-lg relative">
              <div className="flex items-center gap-2 border border-border rounded-2xl bg-card px-4 py-3 shadow-soft focus-within:ring-2 focus-within:ring-ring/20 transition-shadow">
                <Sparkles className="w-4 h-4 text-primary shrink-0" strokeWidth={1.5} />
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask the AI assistant anything..."
                  className="flex-1 text-sm bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <button className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center hover:opacity-90 transition-opacity shrink-0">
                  <Send className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </main>
        </PageTransition>
      </div>
    </div>
  );
};

export default AIAssistant;
