"use client";

import { useState } from "react";

import { Separator } from "@/components/ui/separator";
import client from "./_lib/appolo-client";
import { Header } from "@/components/common/header";
import { Sidebar } from "@/components/common/side-menu";
import { ViewToggle } from "./_components/view-toggle";
import { EmployeeGrid } from "./_components/employee/employee-grid";
import { EmployeeTiles } from "./_components/employee/employee-tile";
import { EmployeeDetailModal } from "./_components/employee/employee-detail-modal";
import { ApolloProvider } from "@apollo/client/react";

export default function HomePage() {
  const [view, setView] = useState<"grid" | "tiles">("grid");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<any | null>(null);

  return (
    <ApolloProvider client={client}>
      <div className="flex min-h-screen flex-col bg-muted/30">
        <Header onHamburger={() => setSidebarOpen(true)} />

        <div className="flex flex-1">
          <Sidebar open={sidebarOpen} onOpenChange={setSidebarOpen} />

          <main className="flex flex-1 justify-center px-4 py-6">
            <div className="flex w-full xl:max-w-6xl max-xl:max-w-[90vw] flex-col gap-4 rounded-2xl border border-border bg-background p-5">
              {/* Page header inside card */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl font-semibold leading-tight">
                    Employee Directory
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Browse employees in a detailed grid or a concise tile view.
                  </p>
                </div>
                <ViewToggle value={view} onChange={setView} />
              </div>

              <Separator />

              {view === "grid" ? (
                <EmployeeGrid onRowClick={setSelectedEmployee} />
              ) : (
                <EmployeeTiles onTileClick={setSelectedEmployee} />
              )}
            </div>
          </main>
        </div>

        <EmployeeDetailModal
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      </div>
    </ApolloProvider>
  );
}
