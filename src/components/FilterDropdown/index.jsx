import filterIcon from '../../assets/icons/filter.svg';
import useDropdown from '../../hooks/useDropdown';
import styles from './styled.module.css';

export default function FilterDropdown({
  label = 'Filter',
  options,
  selected,
  onChange,
}) {
  const { isOpen, toggle, dropdownRef } = useDropdown();

  const handleToggleOption = (value) => {
    onChange(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    );
  };

  return (
    <div className={styles.filter} ref={dropdownRef}>
      <button
        type="button"
        className={styles.trigger}
        onClick={toggle}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls="filter-panel"
      >
        {label}
        {selected.length > 0 && (
          <span className={styles.count}>{selected.length}</span>
        )}
        <img src={filterIcon} width="16" height="16" alt="" />
      </button>
      {isOpen && (
        <fieldset id="filter-panel" className={styles.panel}>
          <legend className={styles.legend}>{label}</legend>
          {options.map((option) => (
            <label key={option.value} className={styles.option}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={selected.includes(option.value)}
                onChange={() => handleToggleOption(option.value)}
              />
              {option.label}
            </label>
          ))}
          {selected.length > 0 && (
            <button
              type="button"
              className={styles.reset}
              onClick={() => onChange([])}
            >
              Reset
            </button>
          )}
        </fieldset>
      )}
    </div>
  );
}
