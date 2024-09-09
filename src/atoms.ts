// atoms.ts
import { atom } from "jotai";
import { type StartStore } from "./app/start/types";

export const startStoreAtom = atom<Partial<StartStore>>({});
