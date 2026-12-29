import { useState } from 'react';
import SearchBar from '../../components/SearchBar';
import styles from './styled.module.css';

export default function LocationPage() {
  const [query, setQuery] = useState('');

  // TODO: replace with RTK Query search request
  const handleSearch = () => {};

  return (
    <section className={`container ${styles.locations}`}>
      <h1 className={styles.title}>Locations</h1>
      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={handleSearch}
        placeholder="Search by city, country, village places"
      />
    </section>
  );
}
