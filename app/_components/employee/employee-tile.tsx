"use client";

import { EMPLOYEES_QUERY } from "@/app/_lib/queries";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useQuery } from "@apollo/client/react";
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
  visible: {
    opacity: 1,
    y: 0,
  },
};

export function EmployeeTiles({ onTileClick }: EmployeeTilesProps) {
  const { data, loading, error } = useQuery(EMPLOYEES_QUERY, {
    variables: { page: 1, pageSize: 12, sortBy: "NAME", sortDirection: "ASC" },
  });

  if (loading) return <p className="text-sm text-muted-foreground">Loading…</p>;
  if (error)
    return (
      <p className="text-sm text-destructive">
        Error loading employees: {error.message}
      </p>
    );

  const employees = (data as any)?.employees?.items ?? [];

  const handleOption = (e: React.MouseEvent, action: string, emp: any) => {
    e.stopPropagation();
    console.log(action, emp);
  };

  return (
    <motion.div
      className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
      variants={tilesContainer}
      initial="hidden"
      animate="visible"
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
                <p className="text-sm font-semibold leading-snug">{emp.name}</p>
                <p className="text-xs text-muted-foreground">{emp.roleTitle}</p>
              </div>
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1"
              >
                <EmployeeActions
                  employee={emp}
                  onAfterChange={() => {}}
                  onEdit={(employee) => {
                    // open your edit dialog here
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
