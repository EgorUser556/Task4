import arrowDownIcon from '../../assets/icons/arrow_down.svg';
import arrowUpIcon from '../../assets/icons/arrow_up.svg';
import useDropdown from '../../hooks/useDropdown';
import styles from './styled.module.css';

export default function SortSelect({
  label = 'Sort by',
  options,
  value,
  onChange,
}) {
  const { isOpen, toggle, close, dropdownRef } = useDropdown();
  const selected =
    options.find((option) => option.value === value) ?? options[0];

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    close();
  };

  return (
    <div className={styles.sort} ref={dropdownRef}>
      <span className={styles.label} id="sort-label">
        {label}
      </span>
      <button
        type="button"
        className={styles.trigger}
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby="sort-label sort-value"
      >
        <span id="sort-value" className={styles.value}>
          {selected.label}
        </span>
        <img
          src={isOpen ? arrowUpIcon : arrowDownIcon}
          width="10"
          height="10"
          alt=""
        />
      </button>
      {isOpen && (
        <ul className={styles.list} role="listbox" aria-labelledby="sort-label">
          {options.map((option) => (
            <li key={option.value} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={option.value === selected.value}
                className={`${styles.option} ${option.value === selected.value ? styles.optionActive : ''}`}
                onClick={() => handleSelect(option.value)}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
