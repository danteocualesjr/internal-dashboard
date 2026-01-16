import { NextResponse } from "next/server";
import { mockStudents, mockCourses } from "@/lib/data/mockData";

export async function GET() {
  const studentsWithDetails = mockStudents.map((student) => {
    const course = mockCourses.find((c) => c.id === student.courseId);
    return {
      ...student,
      course: course ? { name: course.name, cohort: course.cohort } : null,
    };
  });

  return NextResponse.json(studentsWithDetails);
}
