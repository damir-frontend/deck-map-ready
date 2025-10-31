import { deckMapInitStore } from '@app/components/DeckMapReady/model';
import { dangersHydrologyFilterMenuStore } from '@app/entities/dangers/dangers-hydrology-filter-menu';
import { dangersStore } from '@app/entities/dangers/model';
import { meteorologyLayerStore } from '@app/entities/meteorology/meteorology-layer';
import { workPointStore } from '@app/entities/work-point/model';
import { isolineStore } from '@app/features/isoline/model';
import { useEffect } from 'react';

export const useInitialDataLoad = () => {
  useEffect(() => {
    const loadData = async () => {
      try {
        await Promise.all([
          meteorologyLayerStore.getState().loadDates(), // список дат: дата, час, тип погоды, источник
          isolineStore.getState().loadIsolineMenu(), // список изолиний (в меню)
          workPointStore.getState().loadPoints(), // точки
          dangersStore.getState().getDangerEvents(), // список опасностей (в меню)
        ]);
        deckMapInitStore.getState().setInitialized(true);

        if (dangersStore.getState().eventsMap.size > 0) {
          dangersHydrologyFilterMenuStore.getState().initialize(); // опасности 26, 32 для гидрологии
        }
      } catch (error) {
        console.error('Ошибка загрузки данных:', error);
      }
    };

    loadData();
  }, []);
};
