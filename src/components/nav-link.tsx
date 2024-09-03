/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import Link from "next/link";

import { cn } from "~/lib/utils";

type NavLinkProps = {
  href: string;
  text?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  variant?: "default" | "default-dark" | "default-white";
  className?: string;
};

const NavLink = React.forwardRef<HTMLAnchorElement, NavLinkProps>(
  (props, ref) => {
    const {
      href,
      text,
      children,
      variant = "default",
      className = "",
      onClick,
    } = props;
    const handleClick = () => {
      if (onClick) {
        onClick();
      }
    };

    const rootClassName = cn(
      "group flex text-base font-medium items-baseline",
      variant === "default" ? "text-indigo-500 hover:text-indigo-200" : "",
      variant === "default-dark" ? "text-gray-900 hover:text-indigo-200" : "",
      variant === "default-white" ? "text-white hover:text-indigo-200" : "",
      className,
    );
    return (
      <Link href={href} passHref legacyBehavior>
        <a ref={ref} className={rootClassName} onClick={handleClick}>
          {children && (
            <React.Fragment>
              {children}
              <div className="ml-2 sm:ml-1" />
            </React.Fragment>
          )}
          {text && <span>{text}</span>}
        </a>
      </Link>
    );
  },
);

NavLink.displayName = "NavLink";

export default NavLink;
