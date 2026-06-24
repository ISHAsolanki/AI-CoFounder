import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Building2, TrendingUp } from "lucide-react";
import { useAuth } from "@clerk/clerk-react";

interface StartupSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

const StartupSettings = ({ isOpen, onClose }: StartupSettingsProps) => {
  const [activeTab, setActiveTab] = useState<"profile" | "metrics">("profile");
  const { userId } = useAuth();
  
  // Profile State
  const [name, setName] = useState("");
  const [stage, setStage] = useState("pre-seed");
  const [businessModel, setBusinessModel] = useState("B2B SaaS");
  const [icp, setIcp] = useState("");
  
  // Metrics State
  const [arr, setArr] = useState("");
  const [churnRate, setChurnRate] = useState("");
  const [runway, setRunway] = useState("");

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    const guestId = localStorage.getItem('guest_id');
    
    try {
      if (activeTab === "profile") {
        await fetch('http://localhost:3000/api/startups', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ guestId, userId, name, stage, businessModel, icp })
        });
      } else {
        const metricsData = [];
        if (arr) metricsData.push({ key: "arr", value: Number(arr) });
        if (churnRate) metricsData.push({ key: "churn_rate", value: Number(churnRate) });
        if (runway) metricsData.push({ key: "runway_months", value: Number(runway) });
        
        await fetch('http://localhost:3000/api/metrics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ guestId, userId, metricsData })
        });
      }
      onClose();
    } catch (error) {
      console.error("Save failed", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-2xl bg-card border border-border rounded-2xl shadow-elevated overflow-hidden pointer-events-auto"
            >
            <div className="flex items-center justify-between p-5 border-b border-border/50">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                {activeTab === "profile" ? <Building2 className="w-5 h-5 text-primary" /> : <TrendingUp className="w-5 h-5 text-primary" />}
                Startup Configuration
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            <div className="flex border-b border-border/50">
              <button 
                onClick={() => setActiveTab("profile")}
                className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "profile" ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
              >
                The Basics
              </button>
              {stage !== "idea" && (
                <button 
                  onClick={() => setActiveTab("metrics")}
                  className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "metrics" ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                >
                  Your Numbers
                </button>
              )}
            </div>

            <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
              {activeTab === "profile" ? (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">What is your startup called?</label>
                    <input value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:border-primary" placeholder="Acme Corp" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Where are you right now?</label>
                      <select value={stage} onChange={e => {
                        setStage(e.target.value);
                        if (e.target.value === "idea") setActiveTab("profile");
                      }} className="w-full px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:border-primary">
                        <option value="idea">Just an idea</option>
                        <option value="pre-seed">Building the MVP (Pre-Seed)</option>
                        <option value="seed">Launched with users (Seed)</option>
                        <option value="series-a">Scaling revenue (Series A)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">How will you make money?</label>
                      <select value={businessModel} onChange={e => setBusinessModel(e.target.value)} className="w-full px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:border-primary">
                        <option value="B2B SaaS">Software Subscriptions (B2B SaaS)</option>
                        <option value="marketplace">Taking a cut (Marketplace)</option>
                        <option value="consumer">Direct to Consumer (B2C)</option>
                        <option value="agency">Services / Consulting (Agency)</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Who is your ideal customer?</label>
                    <textarea value={icp} onChange={e => setIcp(e.target.value)} className="w-full px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:border-primary resize-none" rows={3} placeholder="Mid-market HR directors struggling with compliance..." />
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">What is your Annual Recurring Revenue (ARR)?</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                      <input type="number" value={arr} onChange={e => setArr(e.target.value)} className="w-full pl-7 pr-3 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:border-primary" placeholder="100000" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">What is your Churn Rate?</label>
                      <div className="relative">
                        <input type="number" value={churnRate} onChange={e => setChurnRate(e.target.value)} className="w-full pr-7 pl-3 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:border-primary" placeholder="2.5" />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Months of Runway</label>
                      <input type="number" value={runway} onChange={e => setRunway(e.target.value)} className="w-full px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:border-primary" placeholder="18" />
                    </div>
                  </div>
                  <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                    <p className="text-xs text-primary">Your metrics will be benchmarked against YC aggregate data for your specific stage and business model.</p>
                  </div>
                </>
              )}
            </div>

            <div className="p-5 border-t border-border/50 flex justify-end gap-3 bg-muted/30">
              <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Cancel</button>
              <button 
                onClick={handleSave} 
                disabled={isSaving}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save Configuration"}
              </button>
            </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default StartupSettings;
