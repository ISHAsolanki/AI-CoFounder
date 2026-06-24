import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import PageTransition from "@/components/PageTransition";
import { Search, Star, ArrowRight, Plus } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { canvasTemplates, CanvasTemplate } from "@/data/canvasTemplates";

const categories = [
  "All", "Basic", "Presentation", "Social", "Business", "Marketing", "Personal", "Formal"
];

const categoryColors: Record<string, string> = {
  Basic: "from-gray-400 to-gray-500",
  Presentation: "from-violet-500 to-purple-600",
  Social: "from-pink-500 to-rose-600",
  Business: "from-blue-500 to-indigo-600",
  Marketing: "from-amber-500 to-orange-600",
  Personal: "from-emerald-500 to-teal-600",
  Formal: "from-cyan-500 to-blue-600",
};

const Templates = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<CanvasTemplate | null>(null);
  const navigate = useNavigate();

  const filtered = canvasTemplates.filter((t) => {
    const matchesCategory = activeCategory === "All" || t.category === activeCategory;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const openInEditor = (template: CanvasTemplate) => {
    navigate(`/editor?template=${template.id}&title=${encodeURIComponent(template.title)}`);
  };

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      <div className="flex-1 ml-60 flex flex-col">
        <DashboardHeader />
        <PageTransition>
          <main className="flex-1 px-8 py-8 max-w-6xl mx-auto w-full space-y-6">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Canvas Templates</h1>
              <p className="text-sm text-muted-foreground mt-1">Choose a template to start designing</p>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 transition-shadow"
              />
            </div>

            {/* Category tabs */}
            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Template grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((t) => (
                <div
                  key={t.id}
                  onClick={() => setSelectedTemplate(t)}
                  className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-card transition-all duration-200 cursor-pointer flex flex-col"
                >
                  <div className={`h-32 bg-gradient-to-br ${categoryColors[t.category] || 'from-gray-400 to-gray-500'} flex items-center justify-center`}>
                    <span className="text-4xl">{t.icon}</span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground mb-1">{t.category}</span>
                    <h3 className="text-sm font-semibold text-foreground mb-1">{t.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed flex-1 line-clamp-2">{t.description}</p>
                    <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      Use template <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </PageTransition>
      </div>

      {/* Template preview modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setSelectedTemplate(null)}>
          <div
            className="bg-card rounded-2xl shadow-elevated border border-border w-full max-w-lg mx-4 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`h-40 bg-gradient-to-br ${categoryColors[selectedTemplate.category] || 'from-gray-400 to-gray-500'} flex items-center justify-center`}>
              <span className="text-6xl">{selectedTemplate.icon}</span>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{selectedTemplate.category}</span>
                <h2 className="text-xl font-semibold text-foreground mt-1">{selectedTemplate.title}</h2>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{selectedTemplate.description}</p>
                <p className="text-xs text-muted-foreground mt-2">{selectedTemplate.elements.length} elements included</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => openInEditor(selectedTemplate)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-medium text-primary-foreground bg-primary hover:opacity-90 transition-opacity"
                >
                  Use this template
                </button>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="px-5 py-2.5 rounded-xl text-sm font-medium text-muted-foreground bg-secondary hover:bg-muted transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Templates;
