import styles from './styled.module.css';

export default function LocationCard({ image, title, country, onShop }) {
  return (
    <article className={styles.card}>
      <img
        className={styles.image}
        src={image}
        alt={title}
        loading="lazy"
      />
      <div className={styles.info}>
        <div>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.country}>{country}</p>
        </div>
        <button type="button" className={styles.button} onClick={onShop}>
          Shop
        </button>
      </div>
    </article>
  );
}
