import { Home, FileText, LayoutTemplate, Bot, Puzzle, Settings, ChevronDown, Sparkles } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const navItems: any[] = [];

const DashboardSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-card border-r border-border flex flex-col z-30">
      <div className="px-5 py-5 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary">
          <Sparkles className="w-4 h-4 text-primary-foreground" strokeWidth={1.5} />
        </div>
        <span className="text-lg font-semibold text-foreground">AI Cofounder</span>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-0.5">
      </nav>

      <div className="px-3 pb-4 space-y-3">
      </div>
    </aside>
  );
};

export default DashboardSidebar;
