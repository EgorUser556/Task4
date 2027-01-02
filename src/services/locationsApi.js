import { baseApi } from './baseApi';

const buildLocationsParams = ({
  search,
  sortBy,
  order,
  page,
  limit,
  filters,
}) => {
  const params = { page, limit };

  // MockAPI ignores search when field filters are present,
  // so search by the name field, which combines with other filters
  if (search) params.name = search;
  if (sortBy) {
    params.sortBy = sortBy;
    params.order = order;
  }

  Object.entries(filters ?? {}).forEach(([key, value]) => {
    if (value !== '' && value !== undefined && value !== null) {
      params[key] = value;
    }
  });

  return params;
};

export const locationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLocations: builder.query({
      async queryFn(args, _api, _extraOptions, baseQuery) {
        const result = await baseQuery({
          url: '/locations',
          params: buildLocationsParams(args),
        });

        if (result.error?.status === 404) return { data: [] };
        return result;
      },
      providesTags: (result = []) => [
        ...result.map(({ id }) => ({ type: 'Location', id })),
        { type: 'Location', id: 'LIST' },
      ],
    }),
    getLocationById: builder.query({
      query: (id) => `/locations/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Location', id }],
    }),
  }),
});

export const { useGetLocationsQuery, useGetLocationByIdQuery } = locationsApi;
