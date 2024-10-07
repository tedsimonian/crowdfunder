import { type z } from "zod";
import { type StartFormSchema } from "./_schemas";

export type StartStore = z.infer<typeof StartFormSchema>;
