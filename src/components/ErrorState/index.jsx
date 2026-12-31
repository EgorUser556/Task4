import styles from './styled.module.css';

export default function ErrorState({
  title = 'Something went wrong',
  message = 'Please check your connection and try again.',
  retryText = 'Try again',
  onRetry,
}) {
  return (
    <div className={styles.error} role="alert">
      <span className={styles.icon} aria-hidden="true">
        !
      </span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <button type="button" className={styles.button} onClick={onRetry}>
          {retryText}
        </button>
      )}
    </div>
  );
}
