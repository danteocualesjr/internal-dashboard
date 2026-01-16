"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { GraduationCap, Users, Calendar, TrendingUp } from "lucide-react";

interface Course {
  id: string;
  name: string;
  cohort: string;
  startDate: string;
  endDate: string;
  capacity: number;
  enrolledCount: number;
}

const GRADIENTS = [
  "from-emerald-500 to-teal-500",
  "from-blue-500 to-cyan-500",
  "from-violet-500 to-purple-500",
  "from-amber-500 to-orange-500",
];

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/courses")
      .then((res) => res.json())
      .then((data) => {
        setCourses(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-4 border-slate-200 dark:border-slate-700"></div>
            <div className="absolute top-0 left-0 w-16 h-16 rounded-full border-4 border-transparent border-t-violet-500 animate-spin"></div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Loading courses...</p>
        </div>
      </div>
    );
  }

  const getCapacityColor = (enrolled: number, capacity: number) => {
    const percentage = (enrolled / capacity) * 100;
    if (percentage >= 90) return "text-red-600 dark:text-red-400";
    if (percentage >= 75) return "text-amber-600 dark:text-amber-400";
    return "text-emerald-600 dark:text-emerald-400";
  };

  const getCapacityBg = (enrolled: number, capacity: number) => {
    const percentage = (enrolled / capacity) * 100;
    if (percentage >= 90) return "bg-red-500";
    if (percentage >= 75) return "bg-amber-500";
    return "bg-emerald-500";
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/20">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Courses
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Manage courses and cohorts
            </p>
          </div>
        </div>
      </div>

      {/* Course Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {courses.map((course, index) => {
          const percentage = Math.round((course.enrolledCount / course.capacity) * 100);
          const gradient = GRADIENTS[index % GRADIENTS.length];
          
          return (
            <Card 
              key={course.id} 
              className="overflow-hidden group stat-card-hover"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient Header */}
              <div className={`h-2 bg-gradient-to-r ${gradient}`}></div>
              
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                      <GraduationCap className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{course.name}</CardTitle>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {course.cohort}
                      </p>
                    </div>
                  </div>
                  <Badge 
                    variant={percentage >= 90 ? "destructive" : percentage >= 75 ? "warning" : "success"}
                    className="font-mono"
                  >
                    {percentage}%
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                      <Users className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Students</p>
                      <p className={`font-semibold ${getCapacityColor(course.enrolledCount, course.capacity)}`}>
                        {course.enrolledCount} / {course.capacity}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Available</p>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {course.capacity - course.enrolledCount} spots
                      </p>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-500 dark:text-slate-400">Capacity</span>
                    <span className={`font-medium ${getCapacityColor(course.enrolledCount, course.capacity)}`}>
                      {percentage}% filled
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full transition-all duration-500 ${getCapacityBg(course.enrolledCount, course.capacity)}`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>

                {/* Dates */}
                <div className="flex items-center space-x-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  <span className="text-sm text-slate-600 dark:text-slate-300">
                    {formatDate(course.startDate)} — {formatDate(course.endDate)}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Summary Card */}
      <Card>
        <CardHeader>
          <CardTitle>Course Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{courses.length}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Total Courses</p>
            </div>
            <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <p className="text-3xl font-bold text-slate-900 dark:text-white">
                {courses.reduce((sum, c) => sum + c.enrolledCount, 0)}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Total Enrolled</p>
            </div>
            <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <p className="text-3xl font-bold text-slate-900 dark:text-white">
                {courses.reduce((sum, c) => sum + c.capacity, 0)}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Total Capacity</p>
            </div>
            <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                {courses.reduce((sum, c) => sum + (c.capacity - c.enrolledCount), 0)}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Available Spots</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
