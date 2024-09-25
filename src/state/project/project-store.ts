import { create } from "zustand";

import { type BasicSlice, createBasicSlice } from "./slices/basic-slice";
import {
  type CommunitySlice,
  createCommunitySlice,
} from "./slices/community-slice";
import { type FundingSlice, createFundingSlice } from "./slices/funding-slice";
import {
  type MilestoneSlice,
  createMilestoneSlice,
} from "./slices/milestones-slice";
import { type RewardsSlice, createRewardsSlice } from "./slices/rewards-slice";
import { type ProjectSlice, createProjectSlice } from "./slices/project-slice";
import { createSelectors } from "../create-selectors";

type ProjectState = ProjectSlice &
  BasicSlice &
  FundingSlice &
  RewardsSlice &
  MilestoneSlice &
  CommunitySlice;

const useProjectStoreBase = create<ProjectState>()((...a) => ({
  ...createProjectSlice(...a),
  ...createBasicSlice(...a),
  ...createFundingSlice(...a),
  ...createRewardsSlice(...a),
  ...createMilestoneSlice(...a),
  ...createCommunitySlice(...a),
}));

export const useProjectStore = createSelectors(useProjectStoreBase);
