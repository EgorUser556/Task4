import { createSlice } from '@reduxjs/toolkit';
import { DEFAULT_FILTERS } from '../../components/FilterDropdown/config';

const initialState = {
  search: '',
  sort: 'all',
  filters: DEFAULT_FILTERS,
  page: 1,
  limit: 10,
};

const locationsFiltersSlice = createSlice({
  name: 'locationsFilters',
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
      state.page = 1;
    },
    setSort(state, action) {
      state.sort = action.payload;
      state.page = 1;
    },
    setFilters(state, action) {
      state.filters = action.payload;
      state.page = 1;
    },
    setPage(state, action) {
      state.page = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setSearch, setSort, setFilters, setPage, resetFilters } =
  locationsFiltersSlice.actions;

export const selectLocationsFilters = (state) => state.locationsFilters;

export default locationsFiltersSlice.reducer;
