"use client";

import { UserButton } from "@clerk/nextjs";
import { DashboardIcon } from "@radix-ui/react-icons";

type CustomUserButtonProps = {
  showName?: boolean;
};

const CustomUserButton = (props: CustomUserButtonProps) => {
  return (
    <header>
      <UserButton {...props}>
        <UserButton.MenuItems>
          <UserButton.Link
            label="Dashboard"
            labelIcon={<DashboardIcon />}
            href="/dashboard"
          />
          <UserButton.Action label="manageAccount" />
          <UserButton.Action label="signOut" />
        </UserButton.MenuItems>
      </UserButton>
    </header>
  );
};

export default CustomUserButton;
