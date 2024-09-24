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

  const segments = useMemo(() => {
    const rawSegments = pathname.split("/").filter((segment) => segment !== "");
    return rawSegments.map(maskUUID).filter((segment) => segment);
  }, [pathname]);

  return (
    <Breadcrumb className={className}>
      <BreadcrumbList>
        {segments.map((segment, index) => {
          if (segment === null) return null;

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

// Function to mask UUID
const maskUUID = (segment: string) => {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(segment) ? null : segment;
};

export default RoutedBreadCrumb;
