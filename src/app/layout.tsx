import dynamic from "next/dynamic";
import { GeistSans } from "geist/font/sans";
import { type Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { extractRouterConfig } from "uploadthing/server";
import { Toaster } from "~/components/ui/sonner";
import { Provider as JotaiProvider } from "jotai";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { ourFileRouter } from "~/app/api/uploadthing/core";
import { CSPostHogProvider } from "~/components/analytics/provider";

import Footer from "~/components/footer";
import Navbar from "~/components/nav-bar";
import { TooltipProvider } from "~/components/ui/tooltip";

const PostHogPageView = dynamic(
  () => import("~/components/analytics/posthog-page-view"),
  {
    ssr: false,
  },
);

import "~/styles/globals.css";

export const metadata: Metadata = {
  title: "Fundmeister",
  description: "Fundmeister crowdfunding platform",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <ClerkProvider>
      <CSPostHogProvider>
        <html lang="en" className={`${GeistSans.variable}`}>
          <body>
            <NextSSRPlugin
              /**
               * The `extractRouterConfig` will extract **only** the route configs
               * from the router to prevent additional information from being
               * leaked to the client. The data passed to the client is the same
               * as if you were to fetch `/api/uploadthing` directly.
               */
              routerConfig={extractRouterConfig(ourFileRouter)}
            />
            <PostHogPageView />
            <div className="flex h-screen flex-col justify-between">
              <TooltipProvider>
                <JotaiProvider>
                  <Navbar />
                  <div className="mb-auto">
                    {children}
                    <SpeedInsights />
                  </div>
                  <Footer />
                </JotaiProvider>
              </TooltipProvider>
            </div>
            <Toaster />
          </body>
        </html>
      </CSPostHogProvider>
    </ClerkProvider>
  );
};

export default RootLayout;
