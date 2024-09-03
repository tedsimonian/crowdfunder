import { inngest } from "./client";

/**
 * Create Function:
 *
 * Configuration: id is required and it is the default name that will be displayed on the
 * Inngest dashboard to refer to your function. You can also specify additional options
 * such as concurrency, rateLimit, retries, or batchEvents, and others.
 *
 * Trigger: event is the name of the event that triggers your function. Alternatively,
 * you can use cron to specify a schedule to trigger this function.
 *
 * Handler: the function that is called when the event is received. You can also specify
 * additional options such as invoking other functions from inside this function or logging data.
 */

export const helloWorld = inngest.createFunction(
  { id: "hello-world" },
  { event: "test/hello.world" },
  async ({ event, step }) => {
    await step.sleep("wait-a-moment", "1s");
    return { event, body: "Hello, World!" };
  },
);
