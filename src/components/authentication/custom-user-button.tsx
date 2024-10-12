"use client";

import { UserButton } from "@clerk/nextjs";
import { DashboardIcon } from "@radix-ui/react-icons";

import { getInternalRoute } from "~/lib/routes";

type CustomUserButtonProps = {
  showName?: boolean;
};

const CustomUserButton = (props: CustomUserButtonProps) => {
  return (
    <header>
      <UserButton
        {...props}
        appearance={{
          elements: {
            userButtonPopoverCard: {
              pointerEvents: "initial",
            },
          },
        }}
      >
        <UserButton.MenuItems>
          <UserButton.Link
            label="Dashboard"
            labelIcon={<DashboardIcon />}
            href={getInternalRoute("dashboard", null)}
          />
          <UserButton.Action label="manageAccount" />
          <UserButton.Action label="signOut" />
        </UserButton.MenuItems>
      </UserButton>
    </header>
  );
};

export default CustomUserButton;
