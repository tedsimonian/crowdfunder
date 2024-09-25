import { type StateCreator } from "zustand";

type Milestone = {
  id?: string;
  title: string;
  description: string | null;
  deliveryDate: Date | null;
};

type MilestoneState = {
  milestones: Array<Milestone>;
};

type MilestoneActions = {
  updateAll: (data: MilestoneState) => void;
  updateMilestone: (id: string, milestone: Milestone) => void;
};

export type MilestoneSlice = {
  milestones: MilestoneState & MilestoneActions;
};

export const createMilestoneSlice: StateCreator<
  MilestoneSlice,
  [],
  [],
  MilestoneSlice
> = (set) => ({
  milestones: {
    milestones: [],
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
