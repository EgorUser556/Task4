import filterIcon from '../../assets/icons/filter.svg';
import useDropdown from '../../hooks/useDropdown';
import styles from './styled.module.css';

const getEmptyValue = (type) => (type === 'checkbox' ? false : '');

export default function FilterDropdown({
  label = 'Filter',
  groups,
  value,
  onChange,
}) {
  const { isOpen, toggle, dropdownRef } = useDropdown();

  const activeCount = groups.filter(
    ({ key, type }) => value[key] !== getEmptyValue(type),
  ).length;

  const handleChange = (key, fieldValue) => {
    onChange({ ...value, [key]: fieldValue });
  };

  const handleReset = () => {
    onChange(
      Object.fromEntries(
        groups.map(({ key, type }) => [key, getEmptyValue(type)]),
      ),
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
        {activeCount > 0 && <span className={styles.count}>{activeCount}</span>}
        <img src={filterIcon} width="16" height="16" alt="" />
      </button>
      {isOpen && (
        <div id="filter-panel" className={styles.panel}>
          {groups.map((group) =>
            group.type === 'radio' ? (
              <fieldset key={group.key} className={styles.group}>
                <legend className={styles.legend}>{group.label}</legend>
                {group.options.map((option) => (
                  <label key={option.value} className={styles.option}>
                    <input
                      type="radio"
                      name={`filter-${group.key}`}
                      className={styles.checkbox}
                      checked={value[group.key] === option.value}
                      onChange={() => handleChange(group.key, option.value)}
                    />
                    {option.label}
                  </label>
                ))}
              </fieldset>
            ) : (
              <label key={group.key} className={styles.option}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={value[group.key]}
                  onChange={(event) =>
                    handleChange(group.key, event.target.checked)
                  }
                />
                {group.label}
              </label>
            ),
          )}
          {activeCount > 0 && (
            <button
              type="button"
              className={styles.reset}
              onClick={handleReset}
            >
              Reset
            </button>
          )}
        </div>
      )}
    </div>
  );
}
