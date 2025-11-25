import type { Locale, Theme } from '../App';

interface HeaderProps {
  locale: Locale;
  theme: Theme;
  onToggleTheme: () => void;
  onToggleLocale: () => void;
}

const navLabels: Record<Locale, { home: string; services: string; about: string; contact: string }> = {
  es: {
    home: 'Inicio',
    services: 'Servicios',
    about: 'Nosotros',
    contact: 'Contacto',
  },
  en: {
    home: 'Home',
    services: 'Services',
    about: 'About',
    contact: 'Contact',
  },
};

export const Header = ({ locale, theme, onToggleTheme, onToggleLocale }: HeaderProps) => {
  const labels = navLabels[locale];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="header">
      <div className="header-inner">
      <div className="logo">
        <img
          src="/assets/logo/zuccaro_G.png"
          alt="Zuccaro Coffee & Bakery"
          className="logo-image"
        />
      </div>

        <nav className="nav">
          <button onClick={() => scrollTo('home')} className="nav-link">
            {labels.home}
          </button>
          <button onClick={() => scrollTo('services')} className="nav-link">
            {labels.services}
          </button>
          <button onClick={() => scrollTo('about')} className="nav-link">
            {labels.about}
          </button>
          <button onClick={() => scrollTo('contact')} className="nav-link">
            {labels.contact}
          </button>
        </nav>

        <div className="header-actions">
          <button className="icon-button" onClick={onToggleLocale}>
            {locale === 'es' ? 'ES' : 'EN'}
          </button>
          <button className="icon-button" onClick={onToggleTheme}>
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </header>
  );
};
