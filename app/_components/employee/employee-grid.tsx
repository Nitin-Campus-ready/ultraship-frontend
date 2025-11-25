"use client";

import React from "react";
import { useQuery } from "@apollo/client/react";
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
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EmployeeActions } from "./employee-action";

interface EmployeeGridProps {
  onRowClick: (emp: any) => void;
}

export function EmployeeGrid({ onRowClick }: EmployeeGridProps) {
  // search input (immediate)
  const [search, setSearch] = React.useState("");
  // debounced value for API calls
  const [debouncedSearch, setDebouncedSearch] = React.useState("");
  // department filter
  const [department, setDepartment] = React.useState<string>("all");
  // pagination
  const [page, setPage] = React.useState(1);
  const pageSize = 10;

  // debounce search
  React.useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 500);
    return () => clearTimeout(id);
  }, [search]);

  // reset page when filters change
  React.useEffect(() => {
    setPage(1);
  }, [debouncedSearch, department]);

  const filter: any = {};
  if (debouncedSearch) filter.nameContains = debouncedSearch;
  if (department !== "all") filter.department = department;

  const { data, loading, error, refetch } = useQuery(EMPLOYEES_QUERY, {
    variables: {
      page,
      pageSize,
      sortBy: "NAME",
      sortDirection: "ASC",
      filter,
    },
    notifyOnNetworkStatusChange: true,
  });

  const connection = (data as any)?.employees;
  const rows = connection?.items ?? [];
  const totalCount = connection?.totalCount ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  const isInitialLoading = loading && !data;

  if (error)
    return (
      <p className="text-sm text-destructive">
        Error loading employees: {error.message}
      </p>
    );

  const handleAfterChange = () => {
    refetch();
  };

  return (
    <Card className="overflow-hidden px-4 py-3">
      {/* Filters row */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {/* Bigger input */}
          <Input
            placeholder="Search employees by name..."
            className="h-9 w-64 text-sm md:w-80"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Department dropdown */}
          <Select
            value={department}
            onValueChange={(value) => setDepartment(value)}
          >
            <SelectTrigger className="h-9 w-48 text-sm">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All departments</SelectItem>
              <SelectItem value="Engineering">Engineering</SelectItem>
              <SelectItem value="Sales">Sales</SelectItem>
              <SelectItem value="HR">HR</SelectItem>
              <SelectItem value="Finance">Finance</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {debouncedSearch && (
          <p className="text-[11px] text-muted-foreground">
            Showing results for{" "}
            <span className="font-medium">"{debouncedSearch}"</span>
          </p>
        )}
      </div>

      {/* Table */}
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
                <TableHead className="px-3 py-2 text-right text-xs font-medium">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isInitialLoading ? (
                // skeleton rows
                Array.from({ length: 6 }).map((_, rowIdx) => (
                  <TableRow key={rowIdx}>
                    {Array.from({ length: 11 }).map((_, cellIdx) => (
                      <TableCell key={cellIdx} className="px-3 py-2">
                        <Skeleton className="h-4 w-full" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : rows.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={11}
                    className="px-3 py-6 text-center text-xs text-muted-foreground"
                  >
                    No employees found for the current filters.
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((emp: any) => (
                  <TableRow
                    key={emp.id}
                    className="border-t border-border hover:bg-muted/60"
                  >
                    <TableCell
                      className="cursor-pointer px-3 py-2 font-medium"
                      onClick={() => onRowClick(emp)}
                    >
                      {emp.name}
                    </TableCell>
                    <TableCell
                      className="cursor-pointer px-3 py-2"
                      onClick={() => onRowClick(emp)}
                    >
                      {emp.age}
                    </TableCell>
                    <TableCell
                      className="cursor-pointer px-3 py-2"
                      onClick={() => onRowClick(emp)}
                    >
                      {emp.class}
                    </TableCell>
                    <TableCell
                      className="cursor-pointer px-3 py-2"
                      onClick={() => onRowClick(emp)}
                    >
                      {emp.subjects.join(", ")}
                    </TableCell>
                    <TableCell
                      className="cursor-pointer px-3 py-2"
                      onClick={() => onRowClick(emp)}
                    >
                      {emp.attendance}%
                    </TableCell>
                    <TableCell
                      className="cursor-pointer px-3 py-2"
                      onClick={() => onRowClick(emp)}
                    >
                      {emp.department}
                    </TableCell>
                    <TableCell
                      className="cursor-pointer px-3 py-2"
                      onClick={() => onRowClick(emp)}
                    >
                      {emp.roleTitle}
                    </TableCell>
                    <TableCell
                      className="cursor-pointer px-3 py-2"
                      onClick={() => onRowClick(emp)}
                    >
                      {emp.email}
                    </TableCell>
                    <TableCell
                      className="cursor-pointer px-3 py-2"
                      onClick={() => onRowClick(emp)}
                    >
                      {emp.location}
                    </TableCell>
                    <TableCell
                      className="cursor-pointer px-3 py-2"
                      onClick={() => onRowClick(emp)}
                    >
                      {emp.phone}
                    </TableCell>

                    <TableCell className="px-3 py-2 text-right">
                      <EmployeeActions
                        employee={emp}
                        onAfterChange={handleAfterChange}
                        onEdit={(employee) => {
                          console.log("edit", employee);
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Pagination footer */}
      <div className="mt-2 flex items-center justify-between border-t border-border px-1 pt-2 text-xs text-muted-foreground">
        <div>
          {totalCount > 0 ? (
            <>
              Page <span className="font-medium">{page}</span> of{" "}
              <span className="font-medium">{totalPages}</span> ·{" "}
              <span className="font-medium">{totalCount}</span> employees
            </>
          ) : (
            "No employees to display"
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            className="h-7 px-3"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-7 px-3"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </Button>
        </div>
      </div>
    </Card>
  );
}
