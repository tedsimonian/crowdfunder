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

export const createCommunitySlice: StateCreator<
  CommunitySlice,
  [],
  [],
  CommunitySlice
> = (set) => ({
  community: {
    title: "",
    updateAll: (data) =>
      set((state) => ({ community: { ...state.community, ...data } })),
    updateTitle: (title) =>
      set((state) => ({ community: { ...state.community, title } })),
  },
});
