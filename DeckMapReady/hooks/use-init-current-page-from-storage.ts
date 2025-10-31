import { pageStore } from '@app/entities/pages/model';
import { isValidNumber } from '@app/shared/utils/validation';
import { getValidatedStorageItem } from '@app/utils';
import { useEffect, useRef } from 'react';
import { INITIAL } from '../model';

const STORAGE_KEY = 'currentPage';

export const useInitCurrentPageFromStorage = () => {
  const isInitialized = useRef(false);

  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    const saved = getValidatedStorageItem(
      STORAGE_KEY,
      isValidNumber,
      INITIAL.DEFAULT_CURRENT_PAGE,
    );
    pageStore.getState().setCurrentPage(saved);
  }, []);
};
