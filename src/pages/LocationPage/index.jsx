import { useState } from 'react';
import SearchBar from '../../components/SearchBar';
import SortSelect from '../../components/SortSelect';
import FilterDropdown from '../../components/FilterDropdown';
import LocationCard from '../../components/LocationCard';
import {
  DEFAULT_FILTERS,
  FILTER_GROUPS,
} from '../../components/FilterDropdown/config';
import { SORT_OPTIONS } from '../../components/SortSelect/config';
import { LOCATIONS } from '../../components/LocationCard/config';
import styles from './styled.module.css';

export default function LocationPage() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState(SORT_OPTIONS[0].value);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const handleSearch = () => {
    alert('Search results for location page');
  };

  const handleShop = () => {
    alert('redirect to location details');
  };

  return (
    <section className={`container ${styles.locations}`}>
      <h1 className={styles.title}>Locations</h1>
      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={handleSearch}
        placeholder="Search by city, country, village places"
      />
      <div className={styles.content}>
        <div className={styles.column}>
          <div className={styles.toolbar}>
            <SortSelect
              options={SORT_OPTIONS}
              value={sort}
              onChange={setSort}
            />
            <FilterDropdown
              groups={FILTER_GROUPS}
              value={filters}
              onChange={setFilters}
            />
          </div>
          <ul className={styles.list}>
            {LOCATIONS.map(({ id, title, country, image }) => (
              <li key={id}>
                <LocationCard
                  image={image}
                  title={title}
                  country={country}
                  onShop={handleShop}
                />
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.map} aria-hidden="true" />
      </div>
    </section>
  );
}
