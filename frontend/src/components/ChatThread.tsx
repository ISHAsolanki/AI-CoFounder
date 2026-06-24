import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowUp, ArrowLeft } from "lucide-react";
import { SignInButton, useAuth } from "@clerk/clerk-react";
import ReactMarkdown from "react-markdown";

interface Message {
  role: "user" | "ai" | "assistant";
  content: string;
}

interface ChatThreadProps {
  initialQuery?: string;
  initialSessionId?: string;
  onBack?: () => void;
  onSessionCreated?: (sessionId: string) => void;
}

const ChatThread = ({ initialQuery, initialSessionId, onBack, onSessionCreated }: ChatThreadProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [showSignupNudge, setShowSignupNudge] = useState(false);
  const { userId } = useAuth();

  useEffect(() => {
    const initChat = async () => {
      // Load existing session history
      if (initialSessionId) {
        setIsThinking(true);
        setSessionId(initialSessionId);
        try {
          const res = await fetch(`http://localhost:3000/api/chat/${initialSessionId}`);
          const data = await res.json();
          if (data.messages && data.messages.length > 0) {
            setMessages(data.messages);
          }
        } catch (error) {
          console.error("Failed to load session history", error);
        } finally {
          setIsThinking(false);
        }
        return;
      }

      // Or start a new session
      if (initialQuery && messages.length === 0) {
        setIsThinking(true);
        setMessages([{ role: "user", content: initialQuery }]);
        
        let guestId = localStorage.getItem('guest_id');
        if (!guestId) {
          guestId = crypto.randomUUID();
          localStorage.setItem('guest_id', guestId);
        }

        try {
          const initRes = await fetch('http://localhost:3000/api/sessions/init', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ guestId, userId })
          });
          const initData = await initRes.json();
          setSessionId(initData.sessionId);
          if (onSessionCreated) onSessionCreated(initData.sessionId);

          const chatRes = await fetch('http://localhost:3000/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionId: initData.sessionId, message: initialQuery, guestId, userId })
          });
          
          const data = await chatRes.json();
          setIsThinking(false);

          if (data.type === 'signup_prompt') {
            setShowSignupNudge(true);
            setMessages(prev => [...prev, { role: "ai", content: data.message }]);
          } else {
            setMessages(prev => [...prev, { role: "ai", content: data.content }]);
          }
        } catch (error) {
          console.error("Failed to init chat", error);
          setIsThinking(false);
        }
      }
    };
    initChat();
  }, [initialQuery, initialSessionId]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || !sessionId || showSignupNudge) return;
    
    const userMsg = inputValue;
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setInputValue("");
    setIsThinking(true);
    
    let guestId = localStorage.getItem('guest_id');
    
    try {
      const chatRes = await fetch('http://localhost:3000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, message: userMsg, guestId, userId })
      });
      
      const data = await chatRes.json();
      setIsThinking(false);

      if (data.type === 'signup_prompt') {
        setShowSignupNudge(true);
        setMessages(prev => [...prev, { role: "ai", content: data.message }]);
      } else {
        setMessages(prev => [...prev, { role: "ai", content: data.content }]);
      }
    } catch (error) {
      console.error("Chat error", error);
      setIsThinking(false);
    }
  };

  return (
    <div className="flex-1 w-full max-w-3xl mx-auto px-6 py-4 md:py-6 flex flex-col h-full relative">
      <div className="flex items-center mb-6">
        <button 
          onClick={onBack}
          className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground hover:-translate-x-0.5 transition-all duration-200"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" strokeWidth={1.5} />
          <span>Back</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-32 space-y-8 pr-2">
        {messages.map((msg, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-4 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {(msg.role === "ai" || msg.role === "assistant") && (
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary shrink-0">
                <Sparkles className="w-4 h-4 text-primary-foreground" strokeWidth={1.5} />
              </div>
            )}
            <div 
              className={`px-5 py-3.5 rounded-2xl max-w-[85%] text-[15px] leading-relaxed ${
                msg.role === "user" 
                  ? "bg-secondary text-secondary-foreground rounded-tr-sm" 
                  : "bg-transparent text-foreground prose prose-sm dark:prose-invert max-w-none prose-p:leading-relaxed prose-li:marker:text-foreground prose-strong:text-foreground prose-strong:font-semibold"
              }`}
            >
              {(msg.role === "ai" || msg.role === "assistant") ? (
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              ) : (
                msg.content
              )}
            </div>
          </motion.div>
        ))}

        {isThinking && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-4 justify-start"
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary shrink-0">
              <Sparkles className="w-4 h-4 text-primary-foreground" strokeWidth={1.5} />
            </div>
            <div className="flex items-center gap-1.5 px-4 h-12 bg-transparent text-muted-foreground rounded-2xl">
              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </motion.div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent z-10 pointer-events-none">
        <div className="max-w-3xl mx-auto pointer-events-auto">
          <motion.div 
            layoutId="chat-input-container"
            className="gradient-border shadow-elevated relative z-20"
          >
            <div className="bg-card rounded-2xl p-1 text-left">
              <form onSubmit={handleSubmit} className="relative flex items-end">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit();
                    }
                  }}
                  placeholder="Reply to AI Cofounder..."
                  className="w-full resize-none border-0 bg-transparent px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none min-h-[56px] max-h-[200px]"
                  rows={1}
                />
                <div className="absolute right-3 bottom-3 flex items-center gap-2">
                <button 
                  type="submit"
                  disabled={!inputValue.trim() || showSignupNudge}
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-primary-foreground transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100" 
                  style={{ background: 'var(--gradient-primary)' }}
                >
                  <ArrowUp className="w-4 h-4" strokeWidth={2} />
                </button>
              </div>
            </form>
          </div>
        </motion.div>
        
        {showSignupNudge && (
          <div className="mt-4 p-4 bg-primary/10 border border-primary/20 rounded-xl text-center pointer-events-auto relative z-30">
            <p className="text-sm font-medium text-primary mb-3">You've reached the guest limit.</p>
            <SignInButton mode="modal">
              <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                Sign up to continue & save progress
              </button>
            </SignInButton>
          </div>
        )}

        <div className="text-center mt-3">
           <p className="text-[11px] text-muted-foreground">AI can make mistakes. Consider verifying important information.</p>
        </div>
        </div>
      </div>
    </div>
  );
};

export default ChatThread;
