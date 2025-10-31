import { useInitialDataLoad } from './hooks/use-initial-data-load';
import { LoaderSpinnerCloud } from '@app/shared/ui/loaders/ui';
import { useCurrentPageEffect } from './hooks/use-current-page-effect';
import { useInitCurrentPageFromStorage } from './hooks/use-init-current-page-from-storage';
import { deckMapInitStore } from './model';

export const DeckMapReady = ({ children }: { children: React.ReactNode }) => {
  useInitialDataLoad();
  useInitCurrentPageFromStorage();
  useCurrentPageEffect();

  const isInitialized = deckMapInitStore((state) => state.isInitialized);

  if (!isInitialized) return <LoaderSpinnerCloud />;

  return <>{children}</>;
};
