import { type StateCreator } from "zustand";

import { type Milestone } from "~/types";

type MilestoneWithoutProjectId = Omit<
  Milestone,
  "projectId" | "createdAt" | "updatedAt"
>;

export type MilestoneState = {
  milestones: Array<MilestoneWithoutProjectId>;
};

export type MilestoneActions = {
  updateAll: (data: MilestoneState) => void;
  updateMilestone: (id: string, milestone: MilestoneWithoutProjectId) => void;
};

export type MilestoneSlice = {
  milestones: MilestoneState & MilestoneActions;
};

const initialState: MilestoneState = {
  milestones: [],
};

export const createMilestoneSlice =
  (
    defaultMilestone: Partial<MilestoneState>,
  ): StateCreator<MilestoneSlice, [], [], MilestoneSlice> =>
  (set, _get, _store) => ({
    milestones: {
      ...initialState,
      ...defaultMilestone,
      updateAll: (data) =>
        set((state) => ({
          milestones: {
            ...state.milestones,
            milestones: data.milestones,
          },
        })),
      updateMilestone: (id, milestone) =>
        set((state) => ({
          milestones: {
            ...state.milestones,
            milestones: state.milestones.milestones.map((m) =>
              m.id === id ? { ...m, ...milestone } : m,
            ),
          },
        })),
    },
  });
