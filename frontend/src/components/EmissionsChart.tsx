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

interface EmissionsPoint {
  name: string;
  emissions: number;
  offset?: number;
}

interface CategoryPoint {
  name: string;
  value: number;
  color?: string;
}

const chartColors = [
  "hsl(145, 72%, 45%)",
  "hsl(45, 90%, 55%)",
  "hsl(25, 80%, 55%)",
  "hsl(0, 72%, 55%)",
  "hsl(210, 85%, 60%)",
];

const tooltipStyle = {
  background: "hsl(150 20% 10%)",
  border: "1px solid hsl(150 15% 16%)",
  borderRadius: "8px",
  color: "hsl(140 60% 95%)",
};

const emptyRunData = [{ name: "No runs", emissions: 0, offset: 0 }];

const EmissionsChart = ({ data = [] }: { data?: EmissionsPoint[] }) => {
  const chartData = data.length > 0 ? data : emptyRunData;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="rounded-xl border border-border bg-card p-5 glow-border">
        <h4 className="font-display font-semibold text-card-foreground mb-4">
          Emissions vs Offset (kg CO₂)
        </h4>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(150 15% 16%)" />
            <XAxis dataKey="name" stroke="hsl(150 10% 50%)" fontSize={12} />
            <YAxis stroke="hsl(150 10% 50%)" fontSize={12} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="emissions" fill="hsl(0, 72%, 55%)" radius={[4, 4, 0, 0]} name="Emitted" />
            <Bar dataKey="offset" fill="hsl(145, 72%, 45%)" radius={[4, 4, 0, 0]} name="Offset" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 glow-border">
        <h4 className="font-display font-semibold text-card-foreground mb-4">
          Net Carbon Trend
        </h4>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart
            data={chartData.map((point) => ({
              ...point,
              net: point.emissions - (point.offset ?? 0),
            }))}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(150 15% 16%)" />
            <XAxis dataKey="name" stroke="hsl(150 10% 50%)" fontSize={12} />
            <YAxis stroke="hsl(150 10% 50%)" fontSize={12} />
            <Tooltip contentStyle={tooltipStyle} />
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
};

export const CategoryPieChart = ({ data = [] }: { data?: CategoryPoint[] }) => {
  const chartData = data.length > 0
    ? data.map((entry, index) => ({
        ...entry,
        color: entry.color || chartColors[index % chartColors.length],
      }))
    : [{ name: "No data", value: 1, color: chartColors[0] }];

  return (
    <div className="rounded-xl border border-border bg-card p-5 glow-border">
      <h4 className="font-display font-semibold text-card-foreground mb-4">
        Credits by Category
      </h4>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            dataKey="value"
            stroke="none"
          >
            {chartData.map((entry, index) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex justify-center gap-4 mt-2">
        {chartData.map((entry) => (
          <div key={entry.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: entry.color }} />
            {entry.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmissionsChart;
