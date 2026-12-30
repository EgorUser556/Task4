const SORT_PARAMS = {
  all: {},
  'price-asc': { sortBy: 'guidePrice', order: 'asc' },
  'price-desc': { sortBy: 'guidePrice', order: 'desc' },
  'name-asc': { sortBy: 'name', order: 'asc' },
  rating: { sortBy: 'rating', order: 'desc' },
};

const FILTER_PARAMS = {
  germany: { country: 'Germany' },
  poland: { country: 'Poland' },
  netherlands: { country: 'Netherlands' },
  'size-30': { size: 30 },
  'size-60': { size: 60 },
};

export const mapSortToParams = (sort) => SORT_PARAMS[sort] ?? {};

export const mapFiltersToParams = (filters) =>
  filters.reduce(
    (params, filter) => ({ ...params, ...FILTER_PARAMS[filter] }),
    {},
  );
