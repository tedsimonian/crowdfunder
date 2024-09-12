import "server-only";

import { PostHog } from "posthog-node";

import { env } from "~/env";
import { type VALID_ANALYTIC_EVENTS } from "~/types";

const serverSideAnalytics = () => {
  const posthogClient = new PostHog(env.NEXT_PUBLIC_POSTHOG_KEY, {
    host: env.NEXT_PUBLIC_POSTHOG_HOST,
    flushAt: 1,
    flushInterval: 0,
  });
  return posthogClient;
};

const analyticsServerClient = serverSideAnalytics();

export const trackServerEvent = <TEventKey extends keyof VALID_ANALYTIC_EVENTS>(
  event: TEventKey,
  payload: {
    distinctId: string;
    properties: VALID_ANALYTIC_EVENTS[TEventKey];
  },
) => {
  const { distinctId, properties } = payload;
  analyticsServerClient.capture({
    distinctId,
    event,
    properties,
  });
};

export default analyticsServerClient;
