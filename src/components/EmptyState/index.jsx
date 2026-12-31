import searchIcon from '../../assets/icons/search.svg';
import styles from './styled.module.css';

export default function EmptyState({
  title = 'Nothing found',
  message = 'Try changing your search or filters.',
  actionText = 'Reset filters',
  onAction,
}) {
  return (
    <div className={styles.empty} role="status">
      <span className={styles.icon} aria-hidden="true">
        <img src={searchIcon} width="24" height="24" alt="" />
      </span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.message}>{message}</p>
      {onAction && (
        <button type="button" className={styles.button} onClick={onAction}>
          {actionText}
        </button>
      )}
    </div>
  );
}
