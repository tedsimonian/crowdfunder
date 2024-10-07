import { type StateCreator } from "zustand";

import { type Reward } from "~/types";

export type RewardsState = {
  rewards: Array<Reward>;
};

export type RewardsActions = {
  updateAll: (data: RewardsState) => void;
  updateReward: (id: string, reward: Reward) => void;
};

export type RewardsSlice = {
  rewards: RewardsState & RewardsActions;
};

export const createRewardsSlice: StateCreator<
  RewardsSlice,
  [],
  [],
  RewardsSlice
> = (set) => ({
  rewards: {
    rewards: [],

    updateAll: (data) =>
      set((state) => ({
        rewards: {
          ...state.rewards,
          rewards: data.rewards,
        },
      })),
    updateReward: (id, reward) =>
      set((state) => ({
        rewards: {
          ...state.rewards,
          rewards: state.rewards.rewards.map((r) =>
            r.id === id ? { ...r, ...reward } : r,
          ),
        },
      })),
  },
});
