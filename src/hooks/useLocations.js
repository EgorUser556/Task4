import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useGetLocationsQuery } from '../services/locationsApi';
import {
  mapFiltersToParams,
  mapSortToParams,
} from '../services/locationsQueryParams';
import { selectLocationsFilters } from '../store/slices/locationsFiltersSlice';

export default function useLocations() {
  const { search, sort, filters, page, limit } = useSelector(
    selectLocationsFilters,
  );

  const queryArgs = useMemo(
    () => ({
      search: search.trim(),
      ...mapSortToParams(sort),
      filters: mapFiltersToParams(filters),
      page,
      limit,
    }),
    [search, sort, filters, page, limit],
  );

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetLocationsQuery(queryArgs);

  const items = data ?? [];

  return {
    items,
    isLoading,
    isFetching,
    isError,
    error,
    isEmpty: !isLoading && !isError && items.length === 0,
    hasMore: items.length === limit,
    refetch,
  };
}
