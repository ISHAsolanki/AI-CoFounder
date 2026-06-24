import { Paperclip, MessageSquare, Database, Mic, ArrowUp } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

interface HeroCardProps {
  onChatStart?: (query: string) => void;
  onOpenSettings?: () => void;
}

const HeroCard = ({ onChatStart, onOpenSettings }: HeroCardProps) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (query.trim() && onChatStart) {
      onChatStart(query);
    }
  };

  return (
    <section className="max-w-3xl mx-auto text-center pt-12 md:pt-16">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">AI cofounder for solo builders</h1>
      <p className="text-sm md:text-base text-muted-foreground mb-9">Not a chatbot. A thinking partner that knows your startup, remembers everything, and pushes back when you're wrong.</p>

      <motion.div 
        layoutId="chat-input-container"
        className="gradient-border shadow-card transition-all duration-300 hover:shadow-elevated relative z-20"
      >
        <div className="bg-card rounded-2xl p-1 text-left">
          <form onSubmit={handleSubmit}>
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder="What do you want to think through? Pricing, GTM, hiring, investor pitch..."
              className="w-full resize-none border-0 bg-transparent px-6 pt-6 pb-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none min-h-[110px]"
              rows={3}
            />
            <div className="flex items-center justify-between px-4 pb-4">
              <div className="flex items-center gap-1.5">
                <ActionBtn icon={Paperclip} label="Upload context" type="button" />
                <ActionBtn 
                  icon={MessageSquare} 
                  label="Challenge me" 
                  type="submit" 
                  onClick={handleSubmit} 
                />
                <ActionBtn icon={Database} label="Connect metrics" type="button" onClick={onOpenSettings} />
              </div>
              <div className="flex items-center gap-2">
                <button type="button" className="p-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground hover:-translate-y-0.5 transition-all duration-200">
                  <Mic className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button 
                  type="submit"
                  disabled={!query.trim()}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-primary-foreground transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100" 
                  style={{ background: 'var(--gradient-primary)' }}
                >
                  <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

const ActionBtn = ({ icon: Icon, label, type = "button", onClick }: { icon: React.ElementType; label: string; type?: "button" | "submit" | "reset"; onClick?: () => void }) => (
  <button 
    type={type}
    onClick={onClick}
    className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground hover:-translate-y-0.5 transition-all duration-200"
  >
    <Icon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.5} />
    <span className="hidden sm:inline">{label}</span>
  </button>
);

export default HeroCard;
