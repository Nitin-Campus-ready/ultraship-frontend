"use client";

import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

interface HeaderProps {
  onHamburger: () => void;
}

export function Header({ onHamburger }: HeaderProps) {
  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-card px-4">
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          className="rounded-full md:hidden"
          onClick={onHamburger}
        >
          <Menu className="h-4 w-4" />
        </Button>

        <div className="flex flex-col">
          <span className="text-sm font-semibold leading-tight">
            PeopleView
          </span>
          <span className="text-xs text-muted-foreground">
            Employee management console
          </span>
        </div>
      </div>

      <div className="hidden items-center gap-1 md:flex">
        {["Dashboard", "Employees", "Attendance", "Reports"].map(
          (item, idx) => (
            <Button
              key={item}
              variant={idx === 1 ? "default" : "ghost"}
              size="sm"
              className="rounded-full text-xs"
            >
              {item}
            </Button>
          )
        )}
        <ThemeToggle />
      </div>

      {/* mobile right */}
      <div className="flex items-center gap-2 md:hidden">
        <ThemeToggle />
      </div>
    </header>
  );
}
