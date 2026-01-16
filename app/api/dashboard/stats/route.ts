import { NextResponse } from "next/server";
import {
  mockEnrollments,
  mockWithdrawals,
  mockStudents,
  mockCourses,
} from "@/lib/data/mockData";

export async function GET() {
  const totalEnrollments = mockEnrollments.length;
  const activeEnrollments = mockEnrollments.filter(
    (e) => e.status === "confirmed" || e.status === "pending"
  ).length;
  const totalWithdrawals = mockWithdrawals.length;
  const totalStudents = mockStudents.length;
  const activeStudents = mockStudents.filter((s) => s.status === "active")
    .length;
  const totalCourses = mockCourses.length;
  const totalRevenue = mockEnrollments
    .filter((e) => e.paymentStatus === "paid")
    .reduce((sum, e) => sum + e.amount, 0);
  const totalRefunds = mockWithdrawals.reduce(
    (sum, w) => sum + w.refundAmount,
    0
  );

  const monthlyEnrollments = mockEnrollments.reduce((acc, enrollment) => {
    const month = new Date(enrollment.enrollmentDate).toLocaleDateString(
      "en-US",
      { year: "numeric", month: "short" }
    );
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const monthlyWithdrawals = mockWithdrawals.reduce((acc, withdrawal) => {
    const month = new Date(withdrawal.withdrawalDate).toLocaleDateString(
      "en-US",
      { year: "numeric", month: "short" }
    );
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const enrollmentsByCourse = mockCourses.map((course) => {
    const count = mockEnrollments.filter(
      (e) => e.courseId === course.id
    ).length;
    return {
      name: course.name,
      count,
    };
  });

  return NextResponse.json({
    totalEnrollments,
    activeEnrollments,
    totalWithdrawals,
    totalStudents,
    activeStudents,
    totalCourses,
    totalRevenue,
    totalRefunds,
    monthlyEnrollments,
    monthlyWithdrawals,
    enrollmentsByCourse,
  });
}
