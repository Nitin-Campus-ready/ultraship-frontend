"use client";

import { Button } from "@/components/ui/button";

interface ViewToggleProps {
  value: "grid" | "tiles";
  onChange: (v: "grid" | "tiles") => void;
}

export function ViewToggle({ value, onChange }: ViewToggleProps) {
  return (
    <div className="inline-flex rounded-full border border-border bg-muted/60 p-1">
      <Button
        size="sm"
        variant={value === "grid" ? "default" : "ghost"}
        className="rounded-full text-xs"
        onClick={() => onChange("grid")}
      >
        Grid
      </Button>
      <Button
        size="sm"
        variant={value === "tiles" ? "default" : "ghost"}
        className="rounded-full text-xs"
        onClick={() => onChange("tiles")}
      >
        Tiles
      </Button>
    </div>
  );
}
