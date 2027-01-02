export const FILTER_GROUPS = [
  {
    key: 'country',
    label: 'Country',
    type: 'radio',
    options: [
      { value: '', label: 'All countries' },
      { value: 'Germany', label: 'Germany' },
      { value: 'Poland', label: 'Poland' },
      { value: 'Netherlands', label: 'Netherlands' },
      { value: 'France', label: 'France' },
      { value: 'Austria', label: 'Austria' },
      { value: 'Belgium', label: 'Belgium' },
      { value: 'Italy', label: 'Italy' },
      { value: 'Spain', label: 'Spain' },
      { value: 'Denmark', label: 'Denmark' },
    ],
  },
  { key: 'organic', label: 'Organic only', type: 'checkbox' },
  { key: 'irrigation', label: 'With irrigation', type: 'checkbox' },
];

export const DEFAULT_FILTERS = {
  country: '',
  organic: false,
  irrigation: false,
};
