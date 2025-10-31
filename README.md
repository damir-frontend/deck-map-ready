# Loading and Restoring Map Settings

This module provides a **type-safe, extensible mechanism** for restoring map and UI settings from `localStorage`.

## Overview

All parameters are centralized in a single configuration object `mapSettingsConfig`, which maps each key to:

- a zustand store  
- its setter method  
- a validator and a default value

The `loadSettingsFromLocalStorage` function iterates through this configuration, validates stored data, and applies it to the corresponding store.

## Initialization Flow

The `DeckMapReady` wrapper and a set of hooks  
(`useInitialDataLoad`, `useInitCurrentPageFromStorage`, `useCurrentPageEffect`, etc.)  
coordinate staged data loading and render the UI only after initialization is complete.

## Directory Structure

```text
├── DeckMapReady
│   ├── hooks
│   │   ├── use-current-page-effect.ts
│   │   ├── use-init-current-page-from-storage.ts
│   │   └── use-initial-data-load.ts
│   ├── model.ts
│   ├── ui.tsx
│   └── utils.ts
├── Main.tsx
```

This approach simplifies maintenance, enables safe addition of new settings, and improves app startup by restoring user preferences early.