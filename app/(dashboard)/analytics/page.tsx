"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EnrollmentChart } from "@/components/charts/enrollment-chart";
import { EnrollmentByCourseChart } from "@/components/charts/enrollment-by-course-chart";
import { StatCard } from "@/components/dashboard/stat-card";
import {
  TrendingUp,
  Users,
  DollarSign,
  BookOpen,
  BarChart3,
  Target,
  Zap,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function AnalyticsPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard/stats")
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setLoading(false);
      });
  }, []);

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-4 border-slate-200 dark:border-slate-700"></div>
            <div className="absolute top-0 left-0 w-16 h-16 rounded-full border-4 border-transparent border-t-emerald-500 animate-spin"></div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Loading analytics...</p>
        </div>
      </div>
    );
  }

  const retentionRate = Math.round(
    ((stats.totalEnrollments - stats.totalWithdrawals) /
      stats.totalEnrollments) *
      100
  );

  const avgRevenuePerStudent = Math.round(
    stats.totalRevenue / stats.totalEnrollments
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <BarChart3 className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Analytics
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Detailed analytics and insights
            </p>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Retention Rate"
          value={`${retentionRate}%`}
          description="Student retention"
          icon={Target}
          trend={{ value: 5, isPositive: true }}
          gradient="from-emerald-500 to-teal-500"
          iconBg="bg-emerald-500/10 dark:bg-emerald-500/20"
        />
        <StatCard
          title="Avg Revenue/Student"
          value={formatCurrency(avgRevenuePerStudent)}
          description="Average per enrollment"
          icon={DollarSign}
          trend={{ value: 8, isPositive: true }}
          gradient="from-amber-500 to-yellow-500"
          iconBg="bg-amber-500/10 dark:bg-amber-500/20"
        />
        <StatCard
          title="Active Students"
          value={stats.activeStudents}
          description={`${stats.totalStudents} total`}
          icon={Users}
          trend={{ value: 12, isPositive: true }}
          gradient="from-blue-500 to-cyan-500"
          iconBg="bg-blue-500/10 dark:bg-blue-500/20"
        />
        <StatCard
          title="Active Enrollments"
          value={stats.activeEnrollments}
          description={`${stats.totalEnrollments} total`}
          icon={BookOpen}
          trend={{ value: 10, isPositive: true }}
          gradient="from-violet-500 to-purple-500"
          iconBg="bg-violet-500/10 dark:bg-violet-500/20"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="overflow-hidden">
          <CardHeader className="border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Enrollment Trends</CardTitle>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Monthly comparison
                </p>
              </div>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <span className="text-slate-600 dark:text-slate-400">Enrollments</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-slate-600 dark:text-slate-400">Withdrawals</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <EnrollmentChart
              monthlyEnrollments={stats.monthlyEnrollments}
              monthlyWithdrawals={stats.monthlyWithdrawals}
            />
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader className="border-b border-slate-100 dark:border-slate-800">
            <div>
              <CardTitle>Enrollments by Course</CardTitle>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Distribution across programs
              </p>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <EnrollmentByCourseChart data={stats.enrollmentsByCourse} />
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Financial Summary</CardTitle>
              <DollarSign className="h-5 w-5 text-amber-500" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400">Total Revenue</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {formatCurrency(stats.totalRevenue)}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400">Total Refunds</span>
              <span className="font-semibold text-red-600 dark:text-red-400">
                -{formatCurrency(stats.totalRefunds)}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="font-medium text-slate-900 dark:text-white">Net Revenue</span>
              <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                {formatCurrency(stats.totalRevenue - stats.totalRefunds)}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Enrollment Status</CardTitle>
              <Zap className="h-5 w-5 text-emerald-500" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400">Total Enrollments</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {stats.totalEnrollments}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400">Active</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                {stats.activeEnrollments}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-slate-500 dark:text-slate-400">Withdrawals</span>
              <span className="font-semibold text-red-600 dark:text-red-400">
                {stats.totalWithdrawals}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Course Metrics</CardTitle>
              <TrendingUp className="h-5 w-5 text-violet-500" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400">Total Courses</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {stats.totalCourses}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400">Total Enrolled</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {stats.enrollmentsByCourse.reduce(
                  (sum: number, c: { count: number }) => sum + c.count,
                  0
                )}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-slate-500 dark:text-slate-400">Avg per Course</span>
              <span className="font-semibold text-violet-600 dark:text-violet-400">
                {Math.round(
                  stats.enrollmentsByCourse.reduce(
                    (sum: number, c: { count: number }) => sum + c.count,
                    0
                  ) / stats.totalCourses
                )}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
