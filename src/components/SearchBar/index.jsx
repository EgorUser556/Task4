import searchIcon from '../../assets/icons/search.svg';
import styles from './styled.module.css';

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search',
  buttonText = 'Search',
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(value);
  };

  return (
    <form className={styles.form} role="search" onSubmit={handleSubmit}>
      <img className={styles.icon} src={searchIcon} alt="" />
      <input
        className={styles.input}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      <button className={styles.button} type="submit">
        {buttonText}
      </button>
    </form>
  );
}
