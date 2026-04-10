import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const emissionData = [
  { month: "Jan", emissions: 32, offset: 10 },
  { month: "Feb", emissions: 28, offset: 15 },
  { month: "Mar", emissions: 41, offset: 20 },
  { month: "Apr", emissions: 35, offset: 30 },
  { month: "May", emissions: 50, offset: 25 },
  { month: "Jun", emissions: 47, offset: 38 },
];

const categoryData = [
  { name: "Forestry", value: 45, color: "hsl(145, 72%, 45%)" },
  { name: "Solar", value: 30, color: "hsl(45, 90%, 55%)" },
  { name: "Agriculture", value: 25, color: "hsl(25, 80%, 55%)" },
];

const EmissionsChart = () => (
  <div className="grid md:grid-cols-2 gap-6">
    {/* Emissions vs Offset Bar Chart */}
    <div className="rounded-xl border border-border bg-card p-5 glow-border">
      <h4 className="font-display font-semibold text-card-foreground mb-4">
        Emissions vs Offset (kg CO₂)
      </h4>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={emissionData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(150 15% 16%)" />
          <XAxis dataKey="month" stroke="hsl(150 10% 50%)" fontSize={12} />
          <YAxis stroke="hsl(150 10% 50%)" fontSize={12} />
          <Tooltip
            contentStyle={{
              background: "hsl(150 20% 10%)",
              border: "1px solid hsl(150 15% 16%)",
              borderRadius: "8px",
              color: "hsl(140 60% 95%)",
            }}
          />
          <Bar dataKey="emissions" fill="hsl(0, 72%, 55%)" radius={[4, 4, 0, 0]} name="Emitted" />
          <Bar dataKey="offset" fill="hsl(145, 72%, 45%)" radius={[4, 4, 0, 0]} name="Offset" />
        </BarChart>
      </ResponsiveContainer>
    </div>

    {/* Trend Line */}
    <div className="rounded-xl border border-border bg-card p-5 glow-border">
      <h4 className="font-display font-semibold text-card-foreground mb-4">
        Net Carbon Trend
      </h4>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={emissionData.map((d) => ({ ...d, net: d.emissions - d.offset }))}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(150 15% 16%)" />
          <XAxis dataKey="month" stroke="hsl(150 10% 50%)" fontSize={12} />
          <YAxis stroke="hsl(150 10% 50%)" fontSize={12} />
          <Tooltip
            contentStyle={{
              background: "hsl(150 20% 10%)",
              border: "1px solid hsl(150 15% 16%)",
              borderRadius: "8px",
              color: "hsl(140 60% 95%)",
            }}
          />
          <Line
            type="monotone"
            dataKey="net"
            stroke="hsl(145, 72%, 45%)"
            strokeWidth={2}
            dot={{ fill: "hsl(145, 72%, 45%)", r: 4 }}
            name="Net CO₂"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export const CategoryPieChart = () => (
  <div className="rounded-xl border border-border bg-card p-5 glow-border">
    <h4 className="font-display font-semibold text-card-foreground mb-4">
      Credits by Category
    </h4>
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={categoryData}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={80}
          dataKey="value"
          stroke="none"
        >
          {categoryData.map((entry, i) => (
            <Cell key={i} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: "hsl(150 20% 10%)",
            border: "1px solid hsl(150 15% 16%)",
            borderRadius: "8px",
            color: "hsl(140 60% 95%)",
          }}
        />
      </PieChart>
    </ResponsiveContainer>
    <div className="flex justify-center gap-4 mt-2">
      {categoryData.map((c) => (
        <div key={c.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: c.color }} />
          {c.name}
        </div>
      ))}
    </div>
  </div>
);

export default EmissionsChart;
