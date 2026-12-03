import { Link } from "react-router-dom";
import { Button } from "../ui/Button";

export const Header = () => {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="CheerWiki — на главную">
          <span className="logo-mark" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="6" r="2.5" />
              <circle cx="6" cy="18" r="2.5" />
              <circle cx="18" cy="18" r="2.5" />
              <path d="M12 8.5 7.5 15.5" />
              <path d="M12 8.5 16.5 15.5" />
            </svg>
          </span>
          <span className="logo-text">
            Cheer<strong>Wiki</strong>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Основная навигация">
          <ul>
            <li>
              <Link to="/catalog">Каталог</Link>
            </li>
            <li>
              <Link to="/about">О проекте</Link>
            </li>
          </ul>
        </nav>

        <Link to="/login">
          <Button size="sm">Войти</Button>
        </Link>
      </div>
    </header>
  );
};
