import { SORT_OPTIONS } from '../components/SortSelect/config';

export const mapSortToParams = (sort) => {
  const option = SORT_OPTIONS.find(({ value }) => value === sort);
  if (!option?.sortBy) return {};
  return { sortBy: option.sortBy, order: option.order };
};

// Send only active filters: a non-empty country and checked flags
export const mapFiltersToParams = (filters) =>
  Object.fromEntries(
    Object.entries(filters).filter(
      ([, value]) => value !== '' && value !== false,
    ),
  );
