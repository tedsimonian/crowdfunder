import { type StateCreator } from "zustand";

export type BasicState = {
  title: string;
  description: string;
  subtitle?: string | null;
  category?: string;
  subcategory?: string;
  location?: string;
  image?: string;
  campaignEndDate?: Date | null;
};

export type BasicActions = {
  updateAll: (data: BasicState) => void;
  updateTitle: (title: BasicState["title"]) => void;
  updateDescription: (description: BasicState["description"]) => void;
  updateSubtitle: (subtitle: BasicState["subtitle"]) => void;
  updateCategory: (category: BasicState["category"]) => void;
  updateSubcategory: (subcategory: BasicState["subcategory"]) => void;
  updateLocation: (location: BasicState["location"]) => void;
  updateImage: (image: BasicState["image"]) => void;
  updateCampaignEndDate: (
    campaignEndDate: BasicState["campaignEndDate"],
  ) => void;
};

export type BasicSlice = {
  basic: BasicState & BasicActions;
};

const initialBasic: BasicState = {
  title: "",
  description: "",
  subtitle: "",
  category: "",
  subcategory: "",
  location: "",
  image: "",
  campaignEndDate: null,
};

export const createBasicSlice =
  (
    defaultBasic: Partial<BasicState>,
  ): StateCreator<BasicSlice, [], [], BasicSlice> =>
  (set, _get, _store) => ({
    basic: {
      ...initialBasic,
      ...defaultBasic,
      updateAll: (data) =>
        set((state) => ({ basic: { ...state.basic, ...data } })),
      updateTitle: (title) =>
        set((state) => ({ basic: { ...state.basic, title } })),
      updateDescription: (description) =>
        set((state) => ({ basic: { ...state.basic, description } })),
      updateSubtitle: (subtitle) =>
        set((state) => ({ basic: { ...state.basic, subtitle } })),
      updateCategory: (category) =>
        set((state) => ({ basic: { ...state.basic, category } })),
      updateSubcategory: (subcategory) =>
        set((state) => ({ basic: { ...state.basic, subcategory } })),
      updateLocation: (location) =>
        set((state) => ({ basic: { ...state.basic, location } })),
      updateImage: (image) =>
        set((state) => ({ basic: { ...state.basic, image } })),
      updateCampaignEndDate: (campaignEndDate) =>
        set((state) => ({ basic: { ...state.basic, campaignEndDate } })),
    },
  });
