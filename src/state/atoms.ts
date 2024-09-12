// atoms.ts
import { atomWithStorage } from "jotai/utils";
import { type StartStore } from "../app/(public-pages)/start/types";

export const FORM_DATA_LOCAL_STORAGE_KEY = "start-project-form-data";
export const startStoreAtom = atomWithStorage<Partial<StartStore>>(
  FORM_DATA_LOCAL_STORAGE_KEY,
  {},
);
