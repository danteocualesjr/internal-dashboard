"use client";

import { useState, useEffect } from "react";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  BookOpen,
  TrendingDown,
  DollarSign,
  GraduationCap,
  Activity,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { EnrollmentChart } from "@/components/charts/enrollment-chart";
import { EnrollmentByCourseChart } from "@/components/charts/enrollment-by-course-chart";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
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
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-8 text-white shadow-2xl shadow-emerald-500/25">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Sparkles className="h-5 w-5" />
              <span className="text-sm font-medium text-white/80">Welcome back</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              BloomTech Dashboard
            </h1>
            <p className="mt-2 text-white/80 max-w-lg">
              Track enrollments, monitor student progress, and analyze your school&apos;s performance metrics in real-time.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex items-center space-x-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4">
              <p className="text-sm text-white/80">Today&apos;s Date</p>
              <p className="text-xl font-bold">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Enrollments"
          value={stats.totalEnrollments}
          description={`${stats.activeEnrollments} currently active`}
          icon={BookOpen}
          trend={{ value: 12, isPositive: true }}
          gradient="from-emerald-500 to-teal-500"
          iconBg="bg-emerald-500/10 dark:bg-emerald-500/20"
        />
        <StatCard
          title="Total Students"
          value={stats.totalStudents}
          description={`${stats.activeStudents} active learners`}
          icon={Users}
          trend={{ value: 8, isPositive: true }}
          gradient="from-blue-500 to-cyan-500"
          iconBg="bg-blue-500/10 dark:bg-blue-500/20"
        />
        <StatCard
          title="Withdrawals"
          value={stats.totalWithdrawals}
          description="This month"
          icon={TrendingDown}
          trend={{ value: 5, isPositive: false }}
          gradient="from-red-500 to-orange-500"
          iconBg="bg-red-500/10 dark:bg-red-500/20"
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          description={`${formatCurrency(stats.totalRefunds)} refunded`}
          icon={DollarSign}
          trend={{ value: 15, isPositive: true }}
          gradient="from-amber-500 to-yellow-500"
          iconBg="bg-amber-500/10 dark:bg-amber-500/20"
        />
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="overflow-hidden">
          <CardHeader className="border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Enrollment Trends</CardTitle>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Monthly enrollment vs withdrawal comparison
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
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Enrollments by Course</CardTitle>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Distribution across programs
                </p>
              </div>
              <button className="flex items-center space-x-1 text-sm text-emerald-600 dark:text-emerald-400 font-medium hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">
                <span>View all</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <EnrollmentByCourseChart data={stats.enrollmentsByCourse} />
          </CardContent>
        </Card>
      </div>

      {/* Bottom Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Active Courses</CardTitle>
              <GraduationCap className="h-5 w-5 text-violet-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-slate-900 dark:text-white">
              {stats.totalCourses}
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Active cohorts running
            </p>
            <div className="mt-4 flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-purple-500 border-2 border-white dark:border-slate-800 flex items-center justify-center text-xs font-semibold text-white"
                >
                  C{i + 1}
                </div>
              ))}
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 border-2 border-white dark:border-slate-800 flex items-center justify-center text-xs font-semibold text-slate-600 dark:text-slate-300">
                +{stats.totalCourses - 4}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Retention Rate</CardTitle>
              <Activity className="h-5 w-5 text-emerald-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-slate-900 dark:text-white">
              {Math.round(
                ((stats.totalEnrollments - stats.totalWithdrawals) /
                  stats.totalEnrollments) *
                  100
              )}%
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Student retention rate
            </p>
            <div className="mt-4">
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2.5">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2.5 rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.round(
                      ((stats.totalEnrollments - stats.totalWithdrawals) /
                        stats.totalEnrollments) *
                        100
                    )}%`,
                  }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Net Revenue</CardTitle>
              <DollarSign className="h-5 w-5 text-amber-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-slate-900 dark:text-white">
              {formatCurrency(stats.totalRevenue - stats.totalRefunds)}
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              After refunds processed
            </p>
            <div className="mt-4 flex items-center space-x-2">
              <div className="flex-1 bg-emerald-100 dark:bg-emerald-500/20 rounded-lg p-2 text-center">
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Revenue</p>
                <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  {formatCurrency(stats.totalRevenue)}
                </p>
              </div>
              <div className="flex-1 bg-red-100 dark:bg-red-500/20 rounded-lg p-2 text-center">
                <p className="text-xs text-red-600 dark:text-red-400 font-medium">Refunds</p>
                <p className="text-sm font-bold text-red-700 dark:text-red-300">
                  {formatCurrency(stats.totalRefunds)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
