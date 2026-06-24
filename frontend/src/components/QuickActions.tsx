const ideas = [
  "Roast my pricing",
  "Stress-test my GTM",
  "Prep for investor Qs",
  "Evaluate new feature idea",
  "Pitch deck review",
];

const QuickActions = () => (
  <section className="max-w-3xl mx-auto text-center">
    <p className="text-sm font-medium text-muted-foreground mb-4">Jump into</p>
    <div className="flex flex-wrap justify-center gap-2.5">
      {ideas.map((idea) => (
        <button
          key={idea}
          className="ui-chip"
        >
          {idea}
        </button>
      ))}
    </div>
  </section>
);

export default QuickActions;
