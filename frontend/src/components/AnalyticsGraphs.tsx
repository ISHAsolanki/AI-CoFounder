import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const weeklyData = [
  { day: "Mon", documents: 4, generated: 3 },
  { day: "Tue", documents: 7, generated: 5 },
  { day: "Wed", documents: 5, generated: 4 },
  { day: "Thu", documents: 9, generated: 7 },
  { day: "Fri", documents: 12, generated: 10 },
  { day: "Sat", documents: 6, generated: 4 },
  { day: "Sun", documents: 3, generated: 2 },
];

const monthlyData = [
  { month: "Jan", count: 28 },
  { month: "Feb", count: 35 },
  { month: "Mar", count: 42 },
  { month: "Apr", count: 38 },
  { month: "May", count: 55 },
  { month: "Jun", count: 64 },
];

const AnalyticsGraphs = () => (
  <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
    {/* Area Chart */}
    <div className="ui-surface ui-surface-hover p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-foreground">Weekly Activity</h3>
          <p className="text-xs text-muted-foreground mt-1">Documents created vs AI generated</p>
        </div>
        <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-lg">This Week</span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={weeklyData}>
          <defs>
            <linearGradient id="colorDocs" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(262, 60%, 58%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(262, 60%, 58%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorGen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(330, 70%, 60%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(330, 70%, 60%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(230, 15%, 92%)" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(230, 10%, 52%)" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: "hsl(230, 10%, 52%)" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(0, 0%, 100%)",
              border: "1px solid hsl(230, 15%, 92%)",
              borderRadius: "12px",
              fontSize: "12px",
              boxShadow: "0 4px 24px -4px hsl(230 25% 18% / 0.08)",
            }}
          />
          <Area type="monotone" dataKey="documents" stroke="hsl(262, 60%, 58%)" fill="url(#colorDocs)" strokeWidth={2} />
          <Area type="monotone" dataKey="generated" stroke="hsl(330, 70%, 60%)" fill="url(#colorGen)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>

    {/* Bar Chart */}
    <div className="ui-surface ui-surface-hover p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-foreground">Monthly Overview</h3>
          <p className="text-xs text-muted-foreground mt-1">Total documents per month</p>
        </div>
        <span className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-1 rounded-lg">6 Months</span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={monthlyData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(230, 15%, 92%)" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(230, 10%, 52%)" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: "hsl(230, 10%, 52%)" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(0, 0%, 100%)",
              border: "1px solid hsl(230, 15%, 92%)",
              borderRadius: "12px",
              fontSize: "12px",
              boxShadow: "0 4px 24px -4px hsl(230 25% 18% / 0.08)",
            }}
          />
          <Bar dataKey="count" fill="hsl(262, 60%, 58%)" radius={[6, 6, 0, 0]} barSize={32} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </section>
);

export default AnalyticsGraphs;
