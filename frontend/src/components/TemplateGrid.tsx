import { useState } from "react";

const categories = ["All", "Growth", "Product", "Fundraise"];

const templates = [
  { title: "Pricing teardown", desc: "Analyze and optimize your pricing strategy", category: "Growth", color: "hsl(262, 60%, 92%)" },
  { title: "ICP sharpener", desc: "Refine your ideal customer profile", category: "Product", color: "hsl(200, 70%, 92%)" },
  { title: "Pitch stress-test", desc: "Find holes in your investor narrative", category: "Fundraise", color: "hsl(150, 50%, 90%)" },
  { title: "GTM strategy", desc: "Plan your go-to-market motions", category: "Growth", color: "hsl(330, 60%, 92%)" },
  { title: "Feature prioritization", desc: "Decide what to build next based on impact", category: "Product", color: "hsl(30, 70%, 92%)" },
  { title: "Investor FAQ prep", desc: "Anticipate tough questions from VCs", category: "Fundraise", color: "hsl(210, 60%, 92%)" },
];

const TemplateGrid = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? templates : templates.filter((t) => t.category === active);

  return (
    <section>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-6">
        <div>
          <h2 className="section-title">Think with a framework</h2>
          <p className="section-subtitle">Pick a startup lens and stress-test your strategy.</p>
        </div>
        <div className="flex items-center gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                active === c
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground hover:-translate-y-0.5"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((t) => (
          <div
            key={t.title}
            className="group ui-surface ui-surface-hover p-4 cursor-pointer"
          >
            <div className="h-28 rounded-xl mb-3 flex items-end p-3 transition-transform duration-200 group-hover:scale-[1.02]" style={{ backgroundColor: t.color }}>
              <span className="text-xs font-medium text-foreground/60">{t.category}</span>
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-1.5">{t.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TemplateGrid;
