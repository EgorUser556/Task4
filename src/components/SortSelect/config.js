export const SORT_OPTIONS = [
  { value: 'all', label: 'All' },
  {
    value: 'price-asc',
    label: 'Price: low to high',
    sortBy: 'guidePrice',
    order: 'asc',
  },
  {
    value: 'price-desc',
    label: 'Price: high to low',
    sortBy: 'guidePrice',
    order: 'desc',
  },
  { value: 'name-asc', label: 'Name: A to Z', sortBy: 'name', order: 'asc' },
  { value: 'name-desc', label: 'Name: Z to A', sortBy: 'name', order: 'desc' },
  {
    value: 'rating-desc',
    label: 'Rating: high to low',
    sortBy: 'rating',
    order: 'desc',
  },
  {
    value: 'size-asc',
    label: 'Size: small to large',
    sortBy: 'size',
    order: 'asc',
  },
  {
    value: 'size-desc',
    label: 'Size: large to small',
    sortBy: 'size',
    order: 'desc',
  },
];
