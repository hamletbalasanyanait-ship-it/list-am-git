import { create } from "zustand";

export const useLikeStore = create((set, get) => ({
  likedItems: [],
  toggleLike: (item) => {
    const exists = get().likedItems.some((i) => i.title === item.title);
    set({
      likedItems: exists
        ? get().likedItems.filter((i) => i.title !== item.title)
        : [...get().likedItems, item],
    });
  },
}));