"use client";

import { Sheet, SheetContent } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Users, Settings, HelpCircle, LayoutDashboard } from "lucide-react";
import { motion } from "framer-motion";

interface SidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function Sidebar({ open, onOpenChange }: SidebarProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="p-0">
        <SidebarContent isMobile onItemClick={() => onOpenChange(false)} />
      </SheetContent>
    </Sheet>
  );
}

const navContainer = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

const navItem = {
  hidden: { opacity: 0, x: -6 },
  visible: { opacity: 1, x: 0 },
};

function SidebarContent({
  isMobile,
  onItemClick,
}: {
  isMobile?: boolean;
  onItemClick?: () => void;
}) {
  return (
    <div className={cn("flex h-full flex-col", isMobile && "pt-4")}>
      <div className="px-4 pb-2">
        <p className="text-xs font-semibold uppercase text-muted-foreground">
          Navigation
        </p>
      </div>

      <ScrollArea className="flex-1">
        <motion.nav
          className="space-y-2 px-3 pb-4"
          variants={navContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={navItem}>
            <SidebarPrimaryItem
              icon={<LayoutDashboard className="h-4 w-4" />}
              label="Overview"
              onClick={onItemClick}
            />
          </motion.div>

          <motion.div variants={navItem}>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="employees">
                <AccordionTrigger className="rounded-md px-2 py-2 text-sm hover:bg-muted">
                  <div className="flex items-center gap-1.5">
                    <Users className="h-4 w-4" />
                    <span>Employees</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-1 pt-1">
                  <SidebarSubItem label="All employees" onClick={onItemClick} />
                  <SidebarSubItem label="By department" onClick={onItemClick} />
                  <SidebarSubItem label="New joinees" onClick={onItemClick} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="settings">
                <AccordionTrigger className="rounded-md px-2 py-2 text-sm hover:bg-muted">
                  <div className="flex items-center gap-1.5">
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-1 pt-1">
                  <SidebarSubItem label="Profile" onClick={onItemClick} />
                  <SidebarSubItem
                    label="Access control"
                    onClick={onItemClick}
                  />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>

          <motion.div variants={navItem}>
            <SidebarPrimaryItem
              icon={<HelpCircle className="h-4 w-4" />}
              label="Help"
              onClick={onItemClick}
            />
          </motion.div>
        </motion.nav>
      </ScrollArea>
    </div>
  );
}

function SidebarPrimaryItem({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="flex w-full items-center justify-start gap-2 rounded-md text-sm"
      onClick={onClick}
    >
      {icon}
      <span>{label}</span>
    </Button>
  );
}

function SidebarSubItem({
  label,
  onClick,
}: {
  label: string;
  onClick?: () => void;
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="flex w-full items-center justify-start rounded-md px-3 text-xs text-muted-foreground hover:bg-muted"
      onClick={onClick}
    >
      {label}
    </Button>
  );
}
