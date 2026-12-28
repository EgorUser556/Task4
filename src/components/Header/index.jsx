import { Link, NavLink } from 'react-router-dom';
import styles from './styled.module.css';
import { NAV_LINKS } from './config';
import cartIcon from '../../assets/icons/shopping_bag.svg';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <nav aria-label="Main navigation">
          <ul className={styles.list}>
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `${styles.link} ${isActive ? styles.linkActive : ''}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          <Link to="/cart" className={styles.cart} aria-label="Cart">
            <img src={cartIcon} width="20" height="20" alt="" />
            <span className={styles.cartDot} aria-hidden="true" />
          </Link>
          <button type="button" className={styles.user} aria-label="User menu">
            <span className={styles.avatar} aria-hidden="true">
              U
            </span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
