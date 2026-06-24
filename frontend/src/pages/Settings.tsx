import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import PageTransition from "@/components/PageTransition";
import { User, Bell, Shield, Palette, CreditCard, Globe } from "lucide-react";
import { useState } from "react";

const tabs = [
  { icon: User, label: "Profile" },
  { icon: Bell, label: "Notifications" },
  { icon: Shield, label: "Security" },
  { icon: Palette, label: "Appearance" },
  { icon: CreditCard, label: "Billing" },
  { icon: Globe, label: "Language" },
];

const Settings = () => {
  const [activeTab, setActiveTab] = useState("Profile");

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      <div className="flex-1 ml-60 flex flex-col">
        <DashboardHeader />
        <PageTransition>
          <main className="flex-1 px-8 py-8 max-w-5xl mx-auto w-full space-y-6">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Settings</h1>
              <p className="text-sm text-muted-foreground mt-1">Manage your account and preferences</p>
            </div>

            <div className="flex gap-8">
              <nav className="w-48 shrink-0 space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.label}
                    onClick={() => setActiveTab(tab.label)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                      activeTab === tab.label
                        ? "bg-sidebar-accent text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <tab.icon className="w-4 h-4" strokeWidth={1.5} />
                    {tab.label}
                  </button>
                ))}
              </nav>

              <div className="flex-1 bg-card border border-border rounded-2xl p-6 space-y-6">
                {activeTab === "Profile" && (
                  <>
                    <h2 className="text-lg font-semibold text-foreground">Profile Settings</h2>
                    <div className="flex items-center gap-4 pb-6 border-b border-border">
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-lg font-semibold text-primary">JD</div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Jane Doe</p>
                        <p className="text-xs text-muted-foreground">jane@company.com</p>
                        <button className="mt-1.5 text-xs font-medium text-primary hover:underline">Change photo</button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: "First Name", value: "Jane" },
                        { label: "Last Name", value: "Doe" },
                        { label: "Email", value: "jane@company.com" },
                        { label: "Company", value: "Acme Inc." },
                      ].map((field) => (
                        <div key={field.label}>
                          <label className="block text-xs font-medium text-muted-foreground mb-1.5">{field.label}</label>
                          <input
                            type="text"
                            defaultValue={field.value}
                            className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 transition-shadow"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-end">
                      <button className="px-5 py-2.5 rounded-xl text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity shadow-soft">
                        Save Changes
                      </button>
                    </div>
                  </>
                )}
                {activeTab === "Notifications" && (
                  <>
                    <h2 className="text-lg font-semibold text-foreground">Notification Preferences</h2>
                    <div className="space-y-4">
                      {["Email notifications", "Push notifications", "Document updates", "Weekly digest", "Marketing emails"].map((item) => (
                        <div key={item} className="flex items-center justify-between py-2">
                          <span className="text-sm text-foreground">{item}</span>
                          <div className="w-10 h-6 rounded-full bg-primary/20 relative cursor-pointer">
                            <div className="w-4 h-4 rounded-full bg-primary absolute top-1 left-5 transition-all" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
                {!["Profile", "Notifications"].includes(activeTab) && (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-4">
                      {(() => {
                        const Icon = tabs.find((t) => t.label === activeTab)!.icon;
                        return <Icon className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />;
                      })()}
                    </div>
                    <h3 className="text-sm font-medium text-foreground mb-1">{activeTab} Settings</h3>
                    <p className="text-xs text-muted-foreground">This section is coming soon.</p>
                  </div>
                )}
              </div>
            </div>
          </main>
        </PageTransition>
      </div>
    </div>
  );
};

export default Settings;
