import FeatureCard from '../../components/FeatureCard';
import { FEATURE_CARDS } from '../../components/FeatureCard/config';
import styles from './styled.module.css';

export default function MainPage() {
  const handleStart = () => {
    alert('redirect');
  };

  return (
    <>
      <section className={`container ${styles.hero}`}>
        <h1 className={styles.title}>
          Rent your own field, invest in farming, <br />
          and grow your own vegetables
        </h1>
        <button type="button" className={styles.button} onClick={handleStart}>
          Let&apos;s start
        </button>
      </section>
      <ul className={`container ${styles.cards}`}>
        {FEATURE_CARDS.map(({ id, image, text }) => (
          <li key={id}>
            <FeatureCard image={image} text={text} />
          </li>
        ))}
      </ul>
    </>
  );
}
