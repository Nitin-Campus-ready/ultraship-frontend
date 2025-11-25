"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { EllipsisVertical, Flag, Loader2, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";

interface EmployeeActionsProps {
  employee: any;
  onEdit?: (employee: any) => void;
  onAfterChange?: () => void; // optional: refetch, etc.
}

type ActionType = "edit" | "flag" | "delete" | null;

export function EmployeeActions({
  employee,
  onEdit,
  onAfterChange,
}: EmployeeActionsProps) {
  const [activeAction, setActiveAction] = useState<ActionType>(null);
  const [loading, setLoading] = useState(false);

  const openDialog = (action: ActionType) => {
    setActiveAction(action);
  };

  const closeDialog = () => {
    if (loading) return;
    setActiveAction(null);
  };

  const simulateAction = () => {
    setLoading(true);

    // fake API delay
    setTimeout(() => {
      setLoading(false);
      setActiveAction(null);
      onAfterChange?.();
    }, 900);
  };

  const handleConfirm = () => {
    // you can hook real mutations here later
    if (activeAction === "edit") {
      onEdit?.(employee);
    }
    simulateAction();
  };

  const isBusy = loading;

  const titleMap: Record<Exclude<ActionType, null>, string> = {
    edit: "Edit employee",
    flag: "Flag employee",
    delete: "Delete employee",
  };

  const descriptionMap: Record<Exclude<ActionType, null>, string> = {
    edit: "Editing is not fully implemented yet. This is a work-in-progress preview.",
    flag: "Mark this employee as flagged for follow-up. This action is currently a visual placeholder.",
    delete:
      "Remove this employee from the directory. This is a non-destructive demo action for now.",
  };

  const primaryLabelMap: Record<Exclude<ActionType, null>, string> = {
    edit: "Edit (WIP)",
    flag: "Flag (WIP)",
    delete: "Delete (WIP)",
  };

  return (
    <>
      {/* ACTION DROPDOWN */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 rounded-full"
            disabled={isBusy}
          >
            {isBusy ? (
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
            ) : (
              <EllipsisVertical className="h-4 w-4" />
            )}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuLabel className="flex items-center justify-between text-xs">
            Actions
            <span className="text-[10px] font-normal text-muted-foreground">
              WIP
            </span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuItem
            className="flex items-center gap-2 text-xs"
            onClick={() => openDialog("edit")}
            disabled={isBusy}
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>Edit</span>
          </DropdownMenuItem>

          <DropdownMenuItem
            className="flex items-center gap-2 text-xs"
            onClick={() => openDialog("flag")}
            disabled={isBusy}
          >
            <Flag className="h-3.5 w-3.5" />
            <span>Flag</span>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            className="flex items-center gap-2 text-xs text-destructive focus:text-destructive"
            onClick={() => openDialog("delete")}
            disabled={isBusy}
          >
            <Trash2 className="h-3.5 w-3.5 text-destructive" />
            <span>Delete</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* POPUP DIALOG */}
      <Dialog open={activeAction !== null} onOpenChange={closeDialog}>
        <DialogContent className="max-w-md">
          {activeAction && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  {activeAction === "edit" && (
                    <Pencil className="h-4 w-4 text-muted-foreground" />
                  )}
                  {activeAction === "flag" && (
                    <Flag className="h-4 w-4 text-muted-foreground" />
                  )}
                  {activeAction === "delete" && (
                    <Trash2 className="h-4 w-4 text-destructive" />
                  )}
                  <span>{titleMap[activeAction]}</span>
                </DialogTitle>
                <DialogDescription>
                  {descriptionMap[activeAction]}
                </DialogDescription>
              </DialogHeader>

              {/* simple “designed” body */}
              <div className="mt-2 space-y-2 rounded-md bg-muted/60 p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Employee</span>
                  <span className="font-medium">{employee.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Role</span>
                  <span>{employee.roleTitle}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Department</span>
                  <span>{employee.department}</span>
                </div>
              </div>

              <DialogFooter className="mt-4 flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={closeDialog}
                  disabled={isBusy}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="flex items-center gap-2"
                  onClick={handleConfirm}
                  disabled={isBusy}
                >
                  {isBusy && (
                    <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                  )}
                  <span>
                    {activeAction ? primaryLabelMap[activeAction] : "Confirm"}
                  </span>
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
