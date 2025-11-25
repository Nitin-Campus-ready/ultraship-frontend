"use client";

import { EMPLOYEES_QUERY } from "@/app/_lib/queries";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQuery } from "@apollo/client/react";
import { EmployeeActions } from "./employee-action";

interface EmployeeGridProps {
  onRowClick: (emp: any) => void;
}

export function EmployeeGrid({ onRowClick }: EmployeeGridProps) {
  const { data, loading, error, refetch } = useQuery(EMPLOYEES_QUERY, {
    variables: { page: 1, pageSize: 10, sortBy: "NAME", sortDirection: "ASC" },
  });

  if (loading) return <p className="text-sm text-muted-foreground">Loading…</p>;
  if (error)
    return (
      <p className="text-sm text-destructive">
        Error loading employees: {error.message}
      </p>
    );

  const rows = (data as any)?.employees?.items ?? [];

  const handleAfterChange = () => {
    refetch();
    // or: client.refetchQueries({ include: [EMPLOYEES_QUERY] });
  };

  return (
    <Card className="overflow-hidden px-4">
      <div className="w-full overflow-x-auto">
        <div className="max-h-[520px] overflow-y-auto">
          <Table className="min-w-[980px] text-sm">
            <TableHeader className="bg-muted">
              <TableRow className="text-xs text-muted-foreground">
                <TableHead className="px-3 py-2 font-medium">Name</TableHead>
                <TableHead className="px-3 py-2 font-medium">Age</TableHead>
                <TableHead className="px-3 py-2 font-medium">Class</TableHead>
                <TableHead className="px-3 py-2 font-medium">
                  Subjects
                </TableHead>
                <TableHead className="px-3 py-2 font-medium">
                  Attendance
                </TableHead>
                <TableHead className="px-3 py-2 font-medium">
                  Department
                </TableHead>
                <TableHead className="px-3 py-2 font-medium">Role</TableHead>
                <TableHead className="px-3 py-2 font-medium">Email</TableHead>
                <TableHead className="px-3 py-2 font-medium">
                  Location
                </TableHead>
                <TableHead className="px-3 py-2 font-medium">Phone</TableHead>
                {/* 👇 new Actions column */}
                <TableHead className="px-3 py-2 text-right text-xs font-medium">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {rows.map((emp: any) => (
                <TableRow
                  key={emp.id}
                  className="border-t border-border hover:bg-muted/60"
                >
                  <TableCell
                    className="px-3 py-2 font-medium cursor-pointer"
                    onClick={() => onRowClick(emp)}
                  >
                    {emp.name}
                  </TableCell>
                  <TableCell
                    className="px-3 py-2 cursor-pointer"
                    onClick={() => onRowClick(emp)}
                  >
                    {emp.age}
                  </TableCell>
                  <TableCell
                    className="px-3 py-2 cursor-pointer"
                    onClick={() => onRowClick(emp)}
                  >
                    {emp.class}
                  </TableCell>
                  <TableCell
                    className="px-3 py-2 cursor-pointer"
                    onClick={() => onRowClick(emp)}
                  >
                    {emp.subjects.join(", ")}
                  </TableCell>
                  <TableCell
                    className="px-3 py-2 cursor-pointer"
                    onClick={() => onRowClick(emp)}
                  >
                    {emp.attendance}%
                  </TableCell>
                  <TableCell
                    className="px-3 py-2 cursor-pointer"
                    onClick={() => onRowClick(emp)}
                  >
                    {emp.department}
                  </TableCell>
                  <TableCell
                    className="px-3 py-2 cursor-pointer"
                    onClick={() => onRowClick(emp)}
                  >
                    {emp.roleTitle}
                  </TableCell>
                  <TableCell
                    className="px-3 py-2 cursor-pointer"
                    onClick={() => onRowClick(emp)}
                  >
                    {emp.email}
                  </TableCell>
                  <TableCell
                    className="px-3 py-2 cursor-pointer"
                    onClick={() => onRowClick(emp)}
                  >
                    {emp.location}
                  </TableCell>
                  <TableCell
                    className="px-3 py-2 cursor-pointer"
                    onClick={() => onRowClick(emp)}
                  >
                    {emp.phone}
                  </TableCell>

                  {/* 👇 actions cell (no onRowClick here) */}
                  <TableCell className="px-3 py-2 text-right">
                    <EmployeeActions
                      employee={emp}
                      onAfterChange={handleAfterChange}
                      onEdit={(employee) => {
                        // open your edit dialog here
                        console.log("edit", employee);
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Card>
  );
}
