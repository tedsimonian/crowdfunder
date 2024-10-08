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

const initialState: RewardsState = {
  rewards: [],
};

export const createRewardsSlice =
  (
    defaultRewards: Partial<RewardsState>,
  ): StateCreator<RewardsSlice, [], [], RewardsSlice> =>
  (set, _get, _store) => ({
    rewards: {
      ...initialState,
      ...defaultRewards,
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
