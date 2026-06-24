import DashboardHeader from "@/components/DashboardHeader";
import HeroCard from "@/components/HeroCard";
import QuickActions from "@/components/QuickActions";
import TemplateGrid from "@/components/TemplateGrid";
import AnalyticsGraphs from "@/components/AnalyticsGraphs";
import PageTransition from "@/components/PageTransition";
import ChatThread from "@/components/ChatThread";
import StartupSettings from "@/components/StartupSettings";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const Index = () => {
  const [chatQuery, setChatQuery] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const chatSessionId = searchParams.get('session');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleChatStart = (query: string) => {
    setChatQuery(query);
    if (chatSessionId) {
      searchParams.delete('session');
      setSearchParams(searchParams);
    }
  };

  const handleSessionSelect = (sessionId: string) => {
    setSearchParams({ session: sessionId });
    setChatQuery(null);
  };

  const handleChatClose = () => {
    setChatQuery(null);
    searchParams.delete('session');
    setSearchParams(searchParams);
  };

  return (
    <div className="flex min-h-screen bg-background relative overflow-hidden">
      {/* Grid Background */}
      <div 
        className="absolute inset-0 z-0 bg-grid-pattern opacity-50 pointer-events-none" 
        style={{
          maskImage: "radial-gradient(ellipse at center 20%, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at center 20%, black 20%, transparent 70%)"
        }}
      />
      
      <div className="flex-1 flex flex-col relative z-10 h-screen overflow-hidden">
        <DashboardHeader onSessionSelect={handleSessionSelect} onOpenSettings={() => setIsSettingsOpen(true)} />
        
        <AnimatePresence mode="wait">
          {!chatQuery && !chatSessionId ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
              transition={{ duration: 0.4 }}
              className="flex-1 w-full max-w-6xl mx-auto px-6 py-6 md:px-8 md:py-8 overflow-y-auto no-scrollbar"
            >
              <div className="space-y-12 pb-12">
                <HeroCard onChatStart={handleChatStart} onOpenSettings={() => setIsSettingsOpen(true)} />
                <QuickActions />
                <TemplateGrid />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col h-full overflow-hidden"
            >
              <ChatThread initialQuery={chatQuery || ""} initialSessionId={chatSessionId || undefined} onBack={handleChatClose} onSessionCreated={(id) => setSearchParams({ session: id })} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <StartupSettings isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
};

export default Index;
