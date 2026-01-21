'use client';

import {
  createContext,
  type Dispatch,
  type ReactNode,
  useContext,
  useMemo,
  useReducer,
} from 'react';
import { getLocalItem, setLocalItem } from '@/lib/storage';

const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const ANIMATION_DURATION = 0.4;

export type State = {
  transitionDuration: number;
  showLogs?: boolean;
  loadingState: Record<string, boolean>;
  searchQuery?: string;
};

type Action =
  | {
    type: 'set_transition_duration';
    payload: number;
  }
  | {
    type: 'set_show_logs';
    payload: boolean;
  }
  | {
    type: 'set_is_loading';
    page: string;
    payload: boolean;
  }
  | {
    type: 'set_search_query';
    payload?: string;
  };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'set_transition_duration': {
      const { payload } = action;

      setLocalItem('animation_duration', payload);

      return {
        ...state,
        transitionDuration: payload,
      };
    }
    case 'set_is_loading': {
      const { page, payload } = action;
      const { loadingState } = state;

      loadingState[page] = payload;

      return {
        ...state,
        loadingState,
      };
    }
    case 'set_show_logs': {
      const { payload } = action;

      setLocalItem('show_logs', payload);

      console.log('Show logs:', payload);

      return {
        ...state,
        showLogs: payload,
      };
    }
    case 'set_search_query': {
      const { payload } = action;

      return {
        ...state,
        searchQuery: payload,
      };
    }
  }
}

const StoreContextContext = createContext<{ state: State; actions: Dispatch<Action> } | null>(null);

type StoreContextProviderProps = {
  children: ReactNode;
};

function StoreContextProvider({ children }: StoreContextProviderProps) {
  const showLogs = getLocalItem('show_logs') || false;
  const duration = getLocalItem('animation_duration') ?? ANIMATION_DURATION;

  const transitionDuration = IS_PRODUCTION
    ? ANIMATION_DURATION
    : duration;

  const initialState: State = {
    showLogs,
    transitionDuration,
    loadingState: {},
  };

  const [state, actions] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ state, actions }), [state]);

  if (!IS_PRODUCTION && showLogs) {
    console.log('state:', state);
  }

  return (
    <StoreContextContext.Provider value={value}>
      {children}
    </StoreContextContext.Provider>
  );
}

function useStoreContext() {
  const context = useContext(StoreContextContext);

  if (!context) {
    throw new Error('Store context must be used within a StoreContextProvider');
  }

  return context;
}

export { StoreContextProvider, useStoreContext };
