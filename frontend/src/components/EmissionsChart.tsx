import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface EmissionsChartProps {
  data: Array<{ name: string; emissions: number }>;
}

const EmissionsChart = ({ data }: EmissionsChartProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="card-elevated p-6"
    >
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
        Emissions Over Runs
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 14% 14%)" />
            <XAxis
              dataKey="name"
              tick={{ fill: "hsl(215 14% 50%)", fontSize: 12 }}
              axisLine={{ stroke: "hsl(220 14% 14%)" }}
            />
            <YAxis
              tick={{ fill: "hsl(215 14% 50%)", fontSize: 12 }}
              axisLine={{ stroke: "hsl(220 14% 14%)" }}
              tickFormatter={(v) => v.toExponential(1)}
            />
            <Tooltip
              contentStyle={{
                background: "hsl(220 18% 7%)",
                border: "1px solid hsl(220 14% 14%)",
                borderRadius: "0.5rem",
                color: "hsl(210 20% 92%)",
                fontSize: 13,
              }}
              formatter={(value: number) => [value.toExponential(3) + " kg", "CO₂"]}
            />
            <Bar
              dataKey="emissions"
              fill="hsl(142 72% 46%)"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default EmissionsChart;
