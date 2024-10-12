import { type StateCreator } from "zustand";

import { type Budget } from "~/types";

type FundingBudget = Omit<Budget, "projectId" | "createdAt" | "updatedAt">;

export type FundingState = {
  goalAmount: number | null;
  budgets: Array<FundingBudget>;
};

export type FundingActions = {
  updateAll: (data: FundingState) => void;
  updateGoalAmount: (goalAmount: FundingState["goalAmount"]) => void;
  updateBudgets: (budgets: FundingState["budgets"]) => void;
  updateBudget: (id: string, budget: FundingBudget) => void;
};

export type FundingSlice = {
  funding: FundingState & FundingActions;
};

const initialState: FundingState = {
  goalAmount: null,
  budgets: [],
};

export const createFundingSlice =
  (
    defaultFunding: Partial<FundingState>,
  ): StateCreator<FundingSlice, [], [], FundingSlice> =>
  (set, _get, _store) => ({
    funding: {
      ...initialState,
      ...defaultFunding,
      updateAll: (data) =>
        set((state) => ({ funding: { ...state.funding, ...data } })),
      updateGoalAmount: (goalAmount) =>
        set((state) => ({ funding: { ...state.funding, goalAmount } })),
      updateBudgets: (budgets) =>
        set((state) => ({ funding: { ...state.funding, budgets } })),
      updateBudget: (id, budget) =>
        set((state) => ({
          funding: {
            ...state.funding,
            budgets: state.funding.budgets.map((b) =>
              b.id === id ? { ...b, ...budget } : b,
            ),
          },
        })),
    },
  });
