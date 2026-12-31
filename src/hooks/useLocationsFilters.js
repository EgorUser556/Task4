import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  resetFilters,
  selectLocationsFilters,
  setFilters,
  setSearch,
  setSort,
} from '../store/slices/locationsFiltersSlice';

export default function useLocationsFilters() {
  const dispatch = useDispatch();
  const { search, sort, filters } = useSelector(selectLocationsFilters);

  return {
    search,
    sort,
    filters,
    changeSearch: useCallback(
      (value) => dispatch(setSearch(value)),
      [dispatch],
    ),
    changeSort: useCallback((value) => dispatch(setSort(value)), [dispatch]),
    changeFilters: useCallback(
      (value) => dispatch(setFilters(value)),
      [dispatch],
    ),
    reset: useCallback(() => dispatch(resetFilters()), [dispatch]),
  };
}
