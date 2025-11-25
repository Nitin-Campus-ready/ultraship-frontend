"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface EmployeeDetailModalProps {
  employee: any | null;
  onClose: () => void;
}

export function EmployeeDetailModal({
  employee,
  onClose,
}: EmployeeDetailModalProps) {
  return (
    <AnimatePresence>
      {employee && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl"
          >
            <Card className="rounded-2xl border border-border bg-card p-5 shadow-lg">
              <div className="mb-4 flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold leading-tight">
                    {employee.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {employee.roleTitle} · {employee.department}
                  </p>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 rounded-full"
                  onClick={onClose}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid gap-3 text-sm md:grid-cols-2">
                <Detail label="Age" value={employee.age} />
                <Detail label="Class" value={employee.class} />
                <Detail label="Subjects" value={employee.subjects.join(", ")} />
                <Detail label="Attendance" value={`${employee.attendance}%`} />
                <Detail label="Email" value={employee.email} />
                <Detail label="Phone" value={employee.phone} />
                <Detail label="Location" value={employee.location} />
                <Detail
                  label="Salary"
                  value={`$${employee.salary.toLocaleString()}`}
                />
              </div>

              <div className="mt-4 flex justify-end">
                <Button size="sm" className="rounded-full" onClick={onClose}>
                  Back to tiles
                </Button>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Detail({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <span>{value}</span>
    </div>
  );
}
