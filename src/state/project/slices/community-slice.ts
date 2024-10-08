import { type StateCreator } from "zustand";

export type CommunityState = {
  title: string;
};

export type CommunityActions = {
  updateAll: (data: CommunityState) => void;
  updateTitle: (title: CommunityState["title"]) => void;
};

export type CommunitySlice = {
  community: CommunityState & CommunityActions;
};

const initialState: CommunityState = {
  title: "",
};

export const createCommunitySlice =
  (
    defaultCommunity: Partial<CommunityState>,
  ): StateCreator<CommunitySlice, [], [], CommunitySlice> =>
  (set, _get, _store) => ({
    community: {
      ...initialState,
      ...defaultCommunity,
      updateAll: (data) =>
        set((state) => ({ community: { ...state.community, ...data } })),
      updateTitle: (title) =>
        set((state) => ({ community: { ...state.community, title } })),
    },
  });
