import { type StateCreator } from "zustand";

type Shipping = "NO_SHIPPING" | "SPECIFIC_COUNTRIES" | "ANYWHERE";

type RewardItem = {
  id?: string;
  title: string;
  quantity: number;
};

type Reward = {
  id?: string;
  title: string;
  amount: number;
  description: string | null;
  items?: Array<RewardItem>;
  shipping: Shipping;
  estimatedDelivery: Date | null;
  quantity: number;
};

type RewardsState = {
  rewards: Array<Reward>;
};

type RewardsActions = {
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
