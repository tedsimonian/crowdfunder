"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "~/components/ui/breadcrumb";

type RoutedBreadCrumbProps = {
  className?: string;
};

const RoutedBreadCrumb = ({ className }: RoutedBreadCrumbProps) => {
  const pathname = usePathname();

  const segments = useMemo(
    () => pathname.split("/").filter((segment) => segment !== ""),
    [pathname],
  );

  return (
    <Breadcrumb className={className}>
      <BreadcrumbList>
        {segments.map((segment, index) => {
          const href = `/${segments.slice(0, index + 1).join("/")}`;
          const isLast = index === segments.length - 1;
          const isFirst = index === 0;

          return (
            <BreadcrumbItem key={href}>
              {!isFirst && <BreadcrumbSeparator />}
              {isLast ? (
                <BreadcrumbPage className="capitalize">
                  {segment}
                </BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link href={href} className="capitalize">
                    {segment}
                  </Link>
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default RoutedBreadCrumb;
