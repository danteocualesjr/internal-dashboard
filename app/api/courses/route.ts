import { NextResponse } from "next/server";
import { mockCourses } from "@/lib/data/mockData";

export async function GET() {
  return NextResponse.json(mockCourses);
}
