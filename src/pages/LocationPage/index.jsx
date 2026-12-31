import { lazy, Suspense, useState } from 'react';
import SearchBar from '../../components/SearchBar';
import SortSelect from '../../components/SortSelect';
import FilterDropdown from '../../components/FilterDropdown';
import LocationCard from '../../components/LocationCard';
import Loader from '../../components/Loader';
import ErrorState from '../../components/ErrorState';
import { FILTER_GROUPS } from '../../components/FilterDropdown/config';
import { SORT_OPTIONS } from '../../components/SortSelect/config';
import useLocations from '../../hooks/useLocations';
import useLocationsFilters from '../../hooks/useLocationsFilters';
import styles from './styled.module.css';

const LocationsMap = lazy(() => import('../../components/LocationsMap'));

export default function LocationPage() {
  const { search, sort, filters, changeSearch, changeSort, changeFilters } =
    useLocationsFilters();
  const { items, isLoading, isFetching, isError, isEmpty, refetch } =
    useLocations();
  const hasStatus = isLoading || isError;
  const [query, setQuery] = useState(search);

  const handleShop = () => {
    alert('redirect to location details');
  };

  return (
    <section className={`container ${styles.locations}`}>
      <h1 className={styles.title}>Locations</h1>
      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={changeSearch}
        placeholder="Search by city, country, village places"
      />
      <div
        className={`${styles.content} ${hasStatus ? styles.contentStatus : ''}`}
      >
        <div className={styles.column}>
          <div className={styles.toolbar}>
            <SortSelect
              options={SORT_OPTIONS}
              value={sort}
              onChange={changeSort}
            />
            <FilterDropdown
              groups={FILTER_GROUPS}
              value={filters}
              onChange={changeFilters}
            />
          </div>
          {/* TODO: replace with EmptyState component */}
          {isEmpty && <p>No locations found</p>}
          {items.length > 0 && (
            <ul
              className={`${styles.list} ${isFetching ? styles.listFetching : ''}`}
              aria-busy={isFetching}
            >
              {items.map(({ id, name, country, image }) => (
                <li key={id}>
                  <LocationCard
                    image={image}
                    title={name}
                    country={country}
                    onShop={handleShop}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
        {hasStatus && (
          <div className={styles.statusArea}>
            {isLoading ? (
              <Loader label="Loading locations..." />
            ) : (
              <ErrorState
                message="We couldn't load locations. Please try again."
                onRetry={refetch}
              />
            )}
          </div>
        )}
        {!hasStatus && (
          <div className={styles.map}>
            <Suspense fallback={null}>
              <LocationsMap items={items} />
            </Suspense>
          </div>
        )}
      </div>
    </section>
  );
}
