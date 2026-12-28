import styles from './styled.module.css';

export default function FeatureCard({ image, text }) {
  return (
    <article className={styles.card}>
      <img
        className={styles.image}
        src={image}
        alt=""
        width="320"
        height="220"
        loading="lazy"
      />
      <p className={styles.text}>{text}</p>
    </article>
  );
}
