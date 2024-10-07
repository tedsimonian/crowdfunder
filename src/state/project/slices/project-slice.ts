import { type StateCreator } from "zustand";

import { type ProjectStatusType } from "~/types";

export type ProjectState = {
  progress: {
    basic: number;
    funding: number;
    rewards: number;
    milestones: number;
    community: number;
    review: number;
  };
  projectStatus: ProjectStatusType;
};

export type ProjectActions = {
  updateProgress: (step: keyof ProjectState["progress"], value: number) => void;
};

export type ProjectSlice = {
  project: ProjectState & ProjectActions;
};

export const createProjectSlice: StateCreator<
  ProjectSlice,
  [],
  [],
  ProjectSlice
> = (set) => ({
  project: {
    progress: {
      basic: 0,
      funding: 0,
      rewards: 0,
      milestones: 0,
      community: 0,
      review: 0,
    },
    projectStatus: "DRAFT",
    updateProgress: (step, value) =>
      set((state) => ({
        project: {
          ...state.project,
          progress: {
            ...state.project.progress,
            [step]: value,
          },
        },
      })),
  },
});
