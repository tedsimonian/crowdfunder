import { create } from "zustand";

import {
  type BasicSlice,
  type BasicState,
  createBasicSlice,
} from "./slices/basic-slice";
import {
  type CommunitySlice,
  type CommunityState,
  createCommunitySlice,
} from "./slices/community-slice";
import {
  type FundingSlice,
  type FundingState,
  createFundingSlice,
} from "./slices/funding-slice";
import {
  type MilestoneSlice,
  type MilestoneState,
  createMilestoneSlice,
} from "./slices/milestones-slice";
import {
  type RewardsSlice,
  type RewardsState,
  createRewardsSlice,
} from "./slices/rewards-slice";
import {
  type ProjectSlice,
  type ProjectState as ProjectBaseState,
  createProjectSlice,
} from "./slices/project-slice";
import { createSelectors } from "../create-selectors";

export type ProjectState = ProjectSlice &
  BasicSlice &
  FundingSlice &
  RewardsSlice &
  MilestoneSlice &
  CommunitySlice;

export type ProjectStateProps = ProjectBaseState &
  BasicState &
  FundingState &
  RewardsState &
  MilestoneState &
  CommunityState;

export const createProjectStore = (
  initialState: Partial<ProjectStateProps> = {},
) =>
  create<ProjectState>()((...a) => ({
    ...createProjectSlice(...a),
    ...createBasicSlice(...a),
    ...createFundingSlice(...a),
    ...createRewardsSlice(...a),
    ...createMilestoneSlice(...a),
    ...createCommunitySlice(...a),
  }));

const useProjectStoreBase = create<ProjectState>()((...a) => ({
  ...createProjectSlice(...a),
  ...createBasicSlice(...a),
  ...createFundingSlice(...a),
  ...createRewardsSlice(...a),
  ...createMilestoneSlice(...a),
  ...createCommunitySlice(...a),
}));

export const useProjectStore = createSelectors(useProjectStoreBase);
