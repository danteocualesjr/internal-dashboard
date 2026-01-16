export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  enrollmentDate: string;
  status: "active" | "graduated" | "withdrawn";
  courseId: string;
}

export interface Course {
  id: string;
  name: string;
  cohort: string;
  startDate: string;
  endDate: string;
  capacity: number;
  enrolledCount: number;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrollmentDate: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  paymentStatus: "pending" | "paid" | "partial" | "refunded";
  amount: number;
}

export interface Withdrawal {
  id: string;
  studentId: string;
  enrollmentId: string;
  withdrawalDate: string;
  reason: string;
  refundAmount: number;
  refundStatus: "pending" | "processed" | "denied";
}

export interface Payment {
  id: string;
  enrollmentId: string;
  amount: number;
  paymentDate: string;
  status: "pending" | "completed" | "failed" | "refunded";
  method: string;
}
