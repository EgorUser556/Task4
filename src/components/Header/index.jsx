import { Link, NavLink } from 'react-router-dom';
import styles from './styled.module.css';
import { NAV_LINKS } from './config';
import cartIcon from '../../assets/icons/shopping_bag.svg';
import burgerIcon from '../../assets/icons/burger_menu.svg';
import crossIcon from '../../assets/icons/cross.svg';
import useBurgerMenu from '../../hooks/useBurgerMenu';
import useActiveNav from '../../hooks/useActiveNav';

export default function Header() {
  const { isOpen, toggle, close, menuRef } = useBurgerMenu();
  const isNavActive = useActiveNav();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <div ref={menuRef}>
          <button
            type="button"
            className={styles.burger}
            onClick={toggle}
            aria-expanded={isOpen}
            aria-controls="main-nav"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            <img
              src={isOpen ? crossIcon : burgerIcon}
              width="24"
              height="24"
              alt=""
            />
          </button>
          <nav
            id="main-nav"
            aria-label="Main navigation"
            className={`${styles.nav} ${isOpen ? styles.navOpen : ''}`}
          >
            <ul className={styles.list}>
              {NAV_LINKS.map(({ to, label, activePaths }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    onClick={close}
                    className={({ isActive }) =>
                      `${styles.link} ${isNavActive(isActive, activePaths) ? styles.linkActive : ''}`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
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
