"use client";

import React, { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { Building2, Menu, PlusIcon } from "lucide-react";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "~/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "~/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/accordion";
import { Button } from "~/components/ui/button";
import CustomUserButton from "~/components/authentication/custom-user-button";
import CustomSignInButton from "~/components/authentication/custom-signin-button";

import { cn } from "~/lib/utils";
import { companyName } from "~/constants";
import { categories } from "~/data/categories";

type Item = {
  id: string;
  title: string;
  href: string;
  icon?: React.ElementType;
  background?: string;
  description?: string;
};

type MenuItem = Item & {
  submenu?: Item[];
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const generateCategoryItems = useCallback(() => {
    return categories.map((category) => ({
      id: category.id,
      title: category.label,
      description: category.description,
      icon: category.icon,
      background: category.color,
      href: `/category/${category.id}`,
    })) as MenuItem[];
  }, []);

  const menuItems = useMemo<MenuItem[]>(() => {
    return [
      { id: "home", title: "Home", href: "/" },
      {
        id: "products",
        title: "Products",
        href: "#",
        submenu: generateCategoryItems(),
      },
      { id: "about", title: "About", href: "/about" },
      { id: "contact", title: "Contact", href: "/contact" },
    ];
  }, [generateCategoryItems]);

  return (
    <div className="relative flex items-center justify-between border-b bg-background px-4">
      <div className="flex items-center">
        <Link href="/" className="flex items-center space-x-2">
          <Building2 className="h-6 w-6" />
          <span className="text-lg font-bold">{companyName}</span>
        </Link>
      </div>

      <NavigationMenu className="hidden md:flex">
        <NavigationMenuList>
          {menuItems.map((item) => (
            <NavigationMenuItem key={item.title}>
              {item.submenu ? (
                <>
                  <NavigationMenuTrigger>{item.title}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="left-0 right-0 top-full w-screen bg-white shadow-lg">
                      <div className="w-full">
                        <ul className="grid grid-cols-4 gap-4 p-6">
                          {item.submenu.map((subItem) => (
                            <ListItem
                              key={subItem.id}
                              title={subItem.title}
                              href={subItem.href}
                              icon={subItem.icon}
                              background={subItem.background}
                              className="font-semibold text-gray-900"
                            >
                              {subItem.description}
                            </ListItem>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </>
              ) : (
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  href={item.href}
                >
                  {item.title}
                </NavigationMenuLink>
              )}
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>

      <div className="flex items-center">
        <div className="relative hidden md:block">
          <div className="flex-shrink-0">
            <NavigationMenu className="hidden md:flex">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "items-center text-indigo-600 hover:text-indigo-800",
                    )}
                    href={"/start"}
                  >
                    <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
                    <span>Start a Project</span>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>
        <div className="relative hidden md:block">
          <SignedOut>
            <CustomSignInButton />
          </SignedOut>
          <SignedIn>
            <CustomUserButton />
          </SignedIn>
        </div>
        {/* Mobile menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <VisuallyHidden.Root>
              <SheetTitle>Menu</SheetTitle>
              <SheetDescription>Sidebar menu</SheetDescription>
            </VisuallyHidden.Root>
            <div className="flex h-full flex-col">
              <nav className="mt-4 flex flex-grow flex-col space-y-4">
                <Accordion type="single" collapsible className="w-full">
                  {menuItems.map((item, index) => (
                    <AccordionItem value={`item-${index}`} key={item.title}>
                      {item.submenu ? (
                        <>
                          <AccordionTrigger className="text-lg font-semibold">
                            {item.title}
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="ml-4 space-y-2">
                              {item.submenu.map((subItem) => (
                                <Link
                                  key={subItem.title}
                                  href={subItem.href}
                                  className="block py-2 text-sm text-muted-foreground hover:text-foreground"
                                  onClick={() => setIsOpen(false)}
                                >
                                  {subItem.title}
                                </Link>
                              ))}
                            </div>
                          </AccordionContent>
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          className="block py-2 text-lg font-semibold hover:text-muted-foreground"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.title}
                        </Link>
                      )}
                    </AccordionItem>
                  ))}
                </Accordion>
              </nav>
              <div className="mt-auto flex flex-col items-center space-y-4">
                <Link href="/start" className="w-full">
                  <Button
                    variant="outline"
                    className="w-full justify-center py-6 text-base font-semibold text-indigo-600 hover:text-indigo-800"
                    onClick={() => setIsOpen(false)}
                  >
                    <PlusIcon className="mr-2 h-4 w-4" /> Start a project
                  </Button>
                </Link>
                <div className="flex w-full items-center justify-center space-x-4 border-t pt-4">
                  <SignedOut>
                    <CustomSignInButton />
                  </SignedOut>
                  <SignedIn>
                    <CustomUserButton showName />
                  </SignedIn>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & {
    icon?: React.ElementType;
    background?: string;
  }
>(({ className, title, icon: Icon, background, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            "flex flex-row sm:flex-col sm:gap-3",
            className,
          )}
          {...props}
        >
          {Icon && (
            <div
              className={cn(
                "flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white",
                background,
              )}
            >
              <Icon aria-hidden="true" className="h-6 w-6 text-white" />
            </div>
          )}
          <div className="text-md font-medium leading-none">
            {title}
            <p className="mt-2 line-clamp-2 text-xs leading-snug text-muted-foreground">
              {children}
            </p>
          </div>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

export default Navbar;
