import "server-only";

import { PostHog } from "posthog-node";
import { env } from "~/env";

const serverSideAnalytics = () => {
  const posthogClient = new PostHog(env.NEXT_PUBLIC_POSTHOG_KEY, {
    host: env.NEXT_PUBLIC_POSTHOG_HOST,
    flushAt: 1,
    flushInterval: 0,
  });
  return posthogClient;
};

const analyticsServerClient = serverSideAnalytics();

// Add event types here...
type VALID_SERVER_EVENTS = {
  "Image Uploaded": {
    url: string;
    userId: string;
  };
};

export const trackServerEvent = <TEventKey extends keyof VALID_SERVER_EVENTS>(
  event: TEventKey,
  payload: {
    distinctId: string;
    properties: VALID_SERVER_EVENTS[TEventKey];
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
