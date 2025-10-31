import { create, TStore } from '@utils';

type TDeckMapInitStore = {
  isInitialized: boolean;
  setInitialized: (isInitialized: boolean) => void;
};

export const deckMapInitStore: TStore<TDeckMapInitStore> = create((set) => ({
  isInitialized: false,
  setInitialized: (isInitialized) => set({ isInitialized }),
}));
