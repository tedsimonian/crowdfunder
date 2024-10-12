"use client";

import {
  LayoutDashboard,
  Menu,
  Monitor,
  Settings,
  Table,
  Users,
} from "lucide-react";

import { Button } from "~/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "~/components/ui/sheet";
import RoutedBreadCrumb from "~/components/routed-bread-crumb";
import { LinksList, type NavItem } from "./_components/navigation-links";

import { getInternalRoute } from "~/lib/routes";

const navigation: NavItem[] = [
  {
    name: "Dashboard",
    href: getInternalRoute("dashboard", null),
    icon: LayoutDashboard,
  },
  {
    name: "My Projects",
    href: getInternalRoute("dashboard_projects", null),
    icon: Monitor,
  },
  {
    name: "Backed Projects",
    href: getInternalRoute("dashboard_backed", null),
    icon: Users,
  },
  {
    name: "Votes",
    href: getInternalRoute("dashboard_votes", null),
    icon: Table,
  },
];

const secondaryNavigation: NavItem[] = [
  {
    name: "Settings",
    href: getInternalRoute("dashboard_settings", null),
    icon: Settings,
  },
];

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="grid min-h-96 w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full flex-col gap-2">
          <div className="flex-1">
            <nav className="flex h-full flex-col justify-between p-2 text-sm font-medium lg:p-4">
              <div className="flex flex-col gap-2">
                <LinksList navItems={navigation} />
              </div>
              <div className="flex flex-col gap-2">
                <LinksList navItems={secondaryNavigation} />
              </div>
            </nav>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 p-2 sm:p-4 lg:px-6">
        <div className="flex items-center gap-4">
          <RoutedBreadCrumb className="hidden md:flex" />
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <nav className="grid gap-2 text-lg font-medium">
                <LinksList navItems={navigation} isMobile />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
        <main>{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
