import { useState } from 'react';
import SearchBar from '../../components/SearchBar';
import SortSelect from '../../components/SortSelect';
import FilterDropdown from '../../components/FilterDropdown';
import { FILTER_OPTIONS } from '../../components/FilterDropdown/config';
import { SORT_OPTIONS } from '../../components/SortSelect/config';
import styles from './styled.module.css';

export default function LocationPage() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState(SORT_OPTIONS[0].value);
  const [filters, setFilters] = useState([]);

  const handleSearch = () => {
      alert("Search results for location page");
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
      <div className={styles.toolbar}>
        <SortSelect options={SORT_OPTIONS} value={sort} onChange={setSort} />
        <FilterDropdown
          options={FILTER_OPTIONS}
          selected={filters}
          onChange={setFilters}
        />
      </div>
    </section>
  );
}
