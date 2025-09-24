import { createContext, useReducer, useCallback, useContext } from 'react';
import type { ReactNode } from 'react';
import type { Repo } from '@/types/repo';
import { fetchTrendingRepos, searchRepos } from '@/api/github';

// State shape
export interface SearchState {
  query: string;
  repos: Repo[];
  totalCount: number;
  page: number;
  loading: boolean;
  error: string | null;
  showTrending: boolean;
}

// Actions
export type SearchAction =
  | { type: 'SEARCH_START'; query: string; page: number }
  | { type: 'SEARCH_SUCCESS'; repos: Repo[]; totalCount: number; page: number }
  | { type: 'SEARCH_ERROR'; error: string }
  | { type: 'TRENDING_START' }
  | { type: 'TRENDING_SUCCESS'; repos: Repo[]; totalCount: number }
  | { type: 'CLEAR_ERROR' };


const initialState: SearchState = {
  query: '',
  repos: [],
  totalCount: 0,
  page: 1,
  loading: false,
  error: null,
  showTrending: true,
};

function reducer(state: SearchState, action: SearchAction): SearchState {
  switch (action.type) {
    case 'SEARCH_START':
      return { ...state, loading: true, error: null, query: action.query, page: action.page, showTrending: false };
    case 'SEARCH_SUCCESS':
      return { ...state, loading: false, repos: action.repos, totalCount: action.totalCount, page: action.page };
    case 'SEARCH_ERROR':
      return { ...state, loading: false, error: action.error, repos: [], totalCount: 0 };
    case 'TRENDING_START':
      return { ...state, loading: true, error: null, showTrending: true };
    case 'TRENDING_SUCCESS':
      return { ...state, loading: false, repos: action.repos, totalCount: action.totalCount };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
}

// Context value shape
interface SearchContextValue extends SearchState {
  search: (query: string, page?: number) => Promise<void>;
  loadTrending: () => Promise<void>;
  clearError: () => void;
}

const SearchContext = createContext<SearchContextValue | undefined>(undefined);

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const loadTrending = useCallback(async () => {
    dispatch({ type: 'TRENDING_START' });
    try {
      const data = await fetchTrendingRepos();
      dispatch({ type: 'TRENDING_SUCCESS', repos: data.items || [], totalCount: data.total_count || 0 });
    } catch {
      dispatch({ type: 'SEARCH_ERROR', error: 'Failed to fetch trending repositories.' });
    }
  }, []);

  const search = useCallback(async (query: string, page = 1) => {
    if (!query.trim()) return;
    dispatch({ type: 'SEARCH_START', query, page });
    try {
      const data = await searchRepos(query, page);
      dispatch({ type: 'SEARCH_SUCCESS', repos: data.items || [], totalCount: data.total_count || 0, page });
    } catch {
      dispatch({ type: 'SEARCH_ERROR', error: 'Failed to fetch repositories.' });
    }
  }, []);

  const clearError = () => dispatch({ type: 'CLEAR_ERROR' });

  const value: SearchContextValue = { ...state, search, loadTrending, clearError };

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
};

// Hook to access search context
export function useSearch(): SearchContextValue {
  const ctx = useContext(SearchContext);
  if (!ctx) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return ctx;
}

