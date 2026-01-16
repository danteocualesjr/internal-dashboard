import { NextResponse } from "next/server";
import {
  mockEnrollments,
  mockStudents,
  mockCourses,
} from "@/lib/data/mockData";

export async function GET() {
  const enrollmentsWithDetails = mockEnrollments.map((enrollment) => {
    const student = mockStudents.find((s) => s.id === enrollment.studentId);
    const course = mockCourses.find((c) => c.id === enrollment.courseId);
    return {
      ...enrollment,
      student: student ? { name: student.name, email: student.email } : null,
      course: course ? { name: course.name, cohort: course.cohort } : null,
    };
  });

  return NextResponse.json(enrollmentsWithDetails);
}
