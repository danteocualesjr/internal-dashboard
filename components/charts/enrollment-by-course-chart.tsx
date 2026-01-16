"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface EnrollmentByCourseChartProps {
  data: { name: string; count: number }[];
}

const COLORS = [
  "hsl(160, 84%, 39%)",  // emerald
  "hsl(199, 89%, 48%)",  // cyan
  "hsl(43, 96%, 56%)",   // amber
  "hsl(280, 65%, 60%)",  // purple
  "hsl(340, 75%, 55%)",  // pink
];

export function EnrollmentByCourseChart({
  data,
}: EnrollmentByCourseChartProps) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" className="dark:stroke-slate-700" horizontal={true} vertical={false} />
        <XAxis
          type="number"
          tick={{ fill: "hsl(220, 9%, 46%)", fontSize: 12 }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          dataKey="name"
          type="category"
          tick={{ fill: "hsl(220, 9%, 46%)", fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          width={120}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(0, 0%, 100%)",
            border: "1px solid hsl(220, 13%, 91%)",
            borderRadius: "12px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
          }}
          labelStyle={{ fontWeight: 600, marginBottom: 4 }}
          cursor={{ fill: "hsl(220, 14%, 96%)", opacity: 0.5 }}
        />
        <Bar
          dataKey="count"
          name="Enrollments"
          radius={[0, 8, 8, 0]}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
