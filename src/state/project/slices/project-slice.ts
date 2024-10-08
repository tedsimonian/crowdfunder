import { type StateCreator } from "zustand";

import { type ProjectStatusType } from "~/types";

export type ProjectState = {
  id: string;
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

const initialState: ProjectState = {
  id: "",
  progress: {
    basic: 0,
    funding: 0,
    rewards: 0,
    milestones: 0,
    community: 0,
    review: 0,
  },
  projectStatus: "DRAFT",
};

export const createProjectSlice =
  (
    defaultProject: Partial<ProjectState>,
  ): StateCreator<ProjectSlice, [], [], ProjectSlice> =>
  (set, _get, _store) => ({
    project: {
      ...initialState,
      ...defaultProject,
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
