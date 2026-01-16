import { NextResponse } from "next/server";
import {
  mockWithdrawals,
  mockStudents,
  mockEnrollments,
} from "@/lib/data/mockData";

export async function GET() {
  const withdrawalsWithDetails = mockWithdrawals.map((withdrawal) => {
    const student = mockStudents.find((s) => s.id === withdrawal.studentId);
    const enrollment = mockEnrollments.find(
      (e) => e.id === withdrawal.enrollmentId
    );
    return {
      ...withdrawal,
      student: student ? { name: student.name, email: student.email } : null,
      enrollment: enrollment
        ? { amount: enrollment.amount, courseId: enrollment.courseId }
        : null,
    };
  });

  return NextResponse.json(withdrawalsWithDetails);
}
