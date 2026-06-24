import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import PageTransition from "@/components/PageTransition";
import { Cloud, Database, Mail, Calendar, MessageSquare, FolderOpen, CheckCircle2, Plus } from "lucide-react";

const integrations = [
  { icon: Cloud, name: "Google Drive", description: "Import and export documents directly from Drive", connected: true },
  { icon: Database, name: "Notion", description: "Sync your Notion workspace and databases", connected: true },
  { icon: Mail, name: "Gmail", description: "Send generated documents via email", connected: false },
  { icon: MessageSquare, name: "Slack", description: "Get notifications and share documents in Slack", connected: true },
  { icon: Calendar, name: "Google Calendar", description: "Schedule document generation and reminders", connected: false },
  { icon: FolderOpen, name: "Dropbox", description: "Backup and sync documents to Dropbox", connected: false },
];

const Integrations = () => (
  <div className="flex min-h-screen bg-background">
    <DashboardSidebar />
    <div className="flex-1 ml-60 flex flex-col">
      <DashboardHeader />
      <PageTransition>
        <main className="flex-1 px-8 py-8 max-w-5xl mx-auto w-full space-y-6">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Integrations</h1>
            <p className="text-sm text-muted-foreground mt-1">Connect your favorite tools and services</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrations.map((item, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-5 hover:shadow-card transition-all duration-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  {item.connected && (
                    <span className="flex items-center gap-1 text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-lg">
                      <CheckCircle2 className="w-3 h-3" strokeWidth={1.5} /> Connected
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">{item.name}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">{item.description}</p>
                <button
                  className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium transition-all ${
                    item.connected
                      ? "border border-border text-muted-foreground hover:bg-muted"
                      : "bg-primary text-primary-foreground hover:opacity-90"
                  }`}
                >
                  {item.connected ? "Configure" : <><Plus className="w-3.5 h-3.5" strokeWidth={1.5} /> Connect</>}
                </button>
              </div>
            ))}
          </div>
        </main>
      </PageTransition>
    </div>
  </div>
);

export default Integrations;
