"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "~/lib/utils";

export type NavItem = {
  name: string;
  href: string;
  icon: React.ElementType;
};

type LinksListProps = {
  navItems: NavItem[];
  isMobile?: boolean;
};

export const LinksList = (props: LinksListProps) => {
  const { navItems, isMobile } = props;
  const pathname = usePathname();

  return navItems.map((item) => {
    const active = item.href === pathname;
    return (
      <Link
        key={item.name}
        href={item.href}
        className={cn(
          active
            ? "bg-indigo-500 text-white"
            : "text-gray-900 hover:bg-indigo-300 hover:text-white",
          isMobile
            ? "mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
            : "flex items-center gap-3 rounded-lg px-3 py-2 transition-all",
        )}
        aria-current={active ? "page" : undefined}
      >
        <item.icon
          className={cn(
            active
              ? "bg-indigo-500 text-white"
              : "text-gray-900 group-hover:text-white",
            isMobile ? "h-4 w-4" : "h-5 w-5",
          )}
          aria-hidden="true"
        />
        {item.name}
      </Link>
    );
  });
};

export default LinksList;
