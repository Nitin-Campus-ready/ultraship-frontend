"use client";

import React from "react";
import { useQuery } from "@apollo/client/react";
import { EMPLOYEES_QUERY } from "@/app/_lib/queries";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { EmployeeActions } from "./employee-action";

interface EmployeeTilesProps {
  onTileClick: (emp: any) => void;
}

const tilesContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const tileItem = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
};

export function EmployeeTiles({ onTileClick }: EmployeeTilesProps) {
  const [search, setSearch] = React.useState("");
  const [debouncedSearch, setDebouncedSearch] = React.useState("");
  const [department, setDepartment] = React.useState<string>("all");
  const [page, setPage] = React.useState(1);
  const pageSize = 12;

  // track if we've already animated page 1 once
  const hasAnimatedOnceRef = React.useRef(false);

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
  const employees = connection?.items ?? [];
  const totalCount = connection?.totalCount ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  // skeleton ONLY on very first load (when data is not here yet)
  const isSkeleton = loading && !data;

  // mark that we've animated once when first page data is ready
  React.useEffect(() => {
    if (!loading && employees.length > 0 && page === 1) {
      hasAnimatedOnceRef.current = true;
    }
  }, [loading, employees.length, page]);

  const shouldAnimateInitial =
    page === 1 && !hasAnimatedOnceRef.current && employees.length > 0;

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
    <div className="flex flex-col gap-3">
      {/* Filters row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Input
            placeholder="Search employees by name..."
            className="h-9 w-64 text-sm md:w-80"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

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

      {/* Content */}
      {isSkeleton ? (
        // 🦴 Only on very first load
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <Card
              key={idx}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-20" />
                </div>
                <Skeleton className="h-8 w-8 rounded-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-4/5" />
                <Skeleton className="h-3 w-3/5" />
              </div>
            </Card>
          ))}
        </div>
      ) : employees.length === 0 ? (
        <p className="py-6 text-center text-xs text-muted-foreground">
          No employees found for the current filters.
        </p>
      ) : (
        <motion.div
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          variants={tilesContainer}
          initial={shouldAnimateInitial ? "hidden" : false}
          animate={shouldAnimateInitial ? "visible" : undefined}
        >
          {employees.map((emp: any) => (
            <motion.div
              key={emp.id}
              variants={tileItem}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <Card
                className="flex cursor-pointer flex-col gap-3 rounded-xl border border-border bg-card p-4 hover:border-primary/70 hover:shadow-sm"
                onClick={() => onTileClick(emp)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold leading-snug">
                      {emp.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {emp.roleTitle}
                    </p>
                  </div>
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1"
                  >
                    <EmployeeActions
                      employee={emp}
                      onAfterChange={handleAfterChange}
                      onEdit={(employee) => {
                        console.log("edit", employee);
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-1 text-sm">
                  <Row label="Department" value={emp.department} />
                  <Row label="Location" value={emp.location} />
                  <Row label="Attendance" value={`${emp.attendance}%`} />
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Pagination footer */}
      <div className="mt-2 flex items-center justify-between border-t border-border pt-2 text-xs text-muted-foreground">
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
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm">{value}</span>
    </div>
  );
}
