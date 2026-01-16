"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { formatDate, formatCurrency } from "@/lib/utils";
import { Search, Plus, Filter, ArrowDownRight } from "lucide-react";

interface Withdrawal {
  id: string;
  studentId: string;
  enrollmentId: string;
  withdrawalDate: string;
  reason: string;
  refundAmount: number;
  refundStatus: string;
  student: { name: string; email: string } | null;
  enrollment: { amount: number; courseId: string } | null;
}

const getRefundVariant = (status: string) => {
  switch (status) {
    case "processed": return "success";
    case "pending": return "warning";
    case "denied": return "destructive";
    default: return "secondary";
  }
};

export default function WithdrawalsPage() {
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [filteredWithdrawals, setFilteredWithdrawals] = useState<Withdrawal[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/withdrawals")
      .then((res) => res.json())
      .then((data) => {
        setWithdrawals(data);
        setFilteredWithdrawals(data);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let filtered = withdrawals;

    if (searchTerm) {
      filtered = filtered.filter(
        (w) =>
          w.student?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          w.student?.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          w.reason.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((w) => w.refundStatus === statusFilter);
    }

    setFilteredWithdrawals(filtered);
  }, [searchTerm, statusFilter, withdrawals]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-4 border-slate-200 dark:border-slate-700"></div>
            <div className="absolute top-0 left-0 w-16 h-16 rounded-full border-4 border-transparent border-t-red-500 animate-spin"></div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Loading withdrawals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/20">
              <ArrowDownRight className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                Withdrawals
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Track student withdrawals and refunds
              </p>
            </div>
          </div>
        </div>
        <Button variant="destructive" className="w-full md:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Record Withdrawal
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search by student name, email, or reason..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-11"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-slate-400" />
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full md:w-44"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="processed">Processed</option>
                <option value="denied">Denied</option>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden">
        <CardHeader className="border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <CardTitle>
              All Withdrawals
            </CardTitle>
            <Badge variant="secondary" className="font-mono">
              {filteredWithdrawals.length} records
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Withdrawal Date</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Refund Status</TableHead>
                <TableHead className="text-right">Refund Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredWithdrawals.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12">
                    <div className="flex flex-col items-center space-y-3">
                      <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center">
                        <ArrowDownRight className="h-6 w-6 text-slate-400" />
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 font-medium">No withdrawals found</p>
                      <p className="text-sm text-slate-400 dark:text-slate-500">Try adjusting your search or filters</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredWithdrawals.map((withdrawal, index) => (
                  <TableRow key={withdrawal.id} style={{ animationDelay: `${index * 50}ms` }} className="animate-fade-in">
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-red-400 to-orange-500 rounded-lg flex items-center justify-center text-white font-semibold text-sm">
                          {withdrawal.student?.name?.charAt(0) || "?"}
                        </div>
                        <div>
                          <div className="font-medium text-slate-900 dark:text-white">
                            {withdrawal.student?.name || "Unknown"}
                          </div>
                          <div className="text-sm text-slate-500 dark:text-slate-400">
                            {withdrawal.student?.email || "N/A"}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-600 dark:text-slate-300">
                      {formatDate(withdrawal.withdrawalDate)}
                    </TableCell>
                    <TableCell className="max-w-xs">
                      <p className="truncate text-slate-600 dark:text-slate-300" title={withdrawal.reason}>
                        {withdrawal.reason}
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getRefundVariant(withdrawal.refundStatus) as any}>
                        {withdrawal.refundStatus}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-semibold text-red-600 dark:text-red-400">
                      -{formatCurrency(withdrawal.refundAmount)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
