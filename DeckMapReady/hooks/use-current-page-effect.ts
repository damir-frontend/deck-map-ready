import { pageStore } from '@app/entities/pages/model';
import { loadSettingsFromLocalStorage } from '../utils';
import { layerStore } from '@app/features/LayerSelector';
import { useEffect } from 'react';

export const useCurrentPageEffect = () => {
  const isLayersLoaded = layerStore((state) => state.isLayersLoaded);
  const currentPage = pageStore((state) => state.currentPage);

  useEffect(() => {
    if (!isLayersLoaded) return;

    loadSettingsFromLocalStorage();
  }, [currentPage, isLayersLoaded]);
};
