import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  gradient?: string;
  iconBg?: string;
}

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  className,
  gradient = "from-emerald-500 to-teal-500",
  iconBg = "bg-emerald-500/10 dark:bg-emerald-500/20",
}: StatCardProps) {
  return (
    <div 
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-white/80 dark:bg-slate-800/50 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-xl shadow-slate-200/20 dark:shadow-slate-900/30 stat-card-hover",
        className
      )}
    >
      {/* Gradient accent */}
      <div className={cn(
        "absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-10 dark:opacity-20 blur-2xl transition-opacity group-hover:opacity-20 dark:group-hover:opacity-30",
        gradient
      )} />
      
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className={cn(
            "flex items-center justify-center w-12 h-12 rounded-xl transition-transform duration-300 group-hover:scale-110",
            iconBg
          )}>
            <Icon className={cn(
              "h-6 w-6 bg-gradient-to-br bg-clip-text",
              gradient.includes("emerald") ? "text-emerald-600 dark:text-emerald-400" :
              gradient.includes("blue") ? "text-blue-600 dark:text-blue-400" :
              gradient.includes("amber") ? "text-amber-600 dark:text-amber-400" :
              gradient.includes("red") ? "text-red-600 dark:text-red-400" :
              "text-emerald-600 dark:text-emerald-400"
            )} />
          </div>
          {trend && (
            <div className={cn(
              "flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold",
              trend.isPositive
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400"
                : "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400"
            )}>
              <span>{trend.isPositive ? "↑" : "↓"}</span>
              <span>{Math.abs(trend.value)}%</span>
            </div>
          )}
        </div>
        
        <div className="mt-4">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {value}
          </p>
          {description && (
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
