import { SignInButton } from "@clerk/nextjs";

import { Button } from "~/components/ui/button";

const CustomSignInButton = () => {
  return (
    <SignInButton>
      <Button>Sign in</Button>
    </SignInButton>
  );
};

export default CustomSignInButton;
