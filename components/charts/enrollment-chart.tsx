"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface EnrollmentChartProps {
  monthlyEnrollments: Record<string, number>;
  monthlyWithdrawals: Record<string, number>;
}

export function EnrollmentChart({
  monthlyEnrollments,
  monthlyWithdrawals,
}: EnrollmentChartProps) {
  const months = Object.keys({
    ...monthlyEnrollments,
    ...monthlyWithdrawals,
  }).sort();

  const data = months.map((month) => ({
    month,
    enrollments: monthlyEnrollments[month] || 0,
    withdrawals: monthlyWithdrawals[month] || 0,
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="enrollmentGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
            <stop offset="100%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="withdrawalGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(0, 84%, 60%)" stopOpacity={0.3} />
            <stop offset="100%" stopColor="hsl(0, 84%, 60%)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" className="dark:stroke-slate-700" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fill: "hsl(220, 9%, 46%)", fontSize: 12 }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fill: "hsl(220, 9%, 46%)", fontSize: 12 }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(0, 0%, 100%)",
            border: "1px solid hsl(220, 13%, 91%)",
            borderRadius: "12px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
          }}
          labelStyle={{ fontWeight: 600, marginBottom: 4 }}
        />
        <Area
          type="monotone"
          dataKey="enrollments"
          stroke="hsl(160, 84%, 39%)"
          strokeWidth={2}
          fill="url(#enrollmentGradient)"
          name="Enrollments"
        />
        <Area
          type="monotone"
          dataKey="withdrawals"
          stroke="hsl(0, 84%, 60%)"
          strokeWidth={2}
          fill="url(#withdrawalGradient)"
          name="Withdrawals"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
