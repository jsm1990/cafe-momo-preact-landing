import type { Locale } from '../App';

const heroText: Record<Locale, { title: string; subtitle: string; ctaPrimary: string; ctaSecondary: string }> = {
  es: {
    title: 'Café Momo – Tostadora de Especialidad desde Monteverde',
    subtitle:
      'Desde las montañas nubosas de Monteverde trabajamos microlotes seleccionados de pequeños productores. Tostamos cada café con dedicación para resaltar su dulzor natural, su aroma y su historia.',
    ctaPrimary: 'Ver servicios',
    ctaSecondary: 'Agendar una catación',
  },
  en: {
    title: 'Café Momo – Specialty Roastery from Monteverde',
    subtitle:
      'From the misty mountains of Monteverde we work with carefully selected microlots from small farmers. We roast each coffee to highlight its natural sweetness, aroma and story.',
    ctaPrimary: 'View services',
    ctaSecondary: 'Book a cupping',
  },
};

interface HeroProps {
  locale: Locale;
}

export const Hero = ({ locale }: HeroProps) => {
  const t = heroText[locale];

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-overlay" />
      <div className="hero-content container">
        <div className="hero-text">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
          <div className="hero-actions">
            <button className="btn primary" onClick={scrollToServices}>
              {t.ctaPrimary}
            </button>
            <button className="btn ghost" onClick={scrollToContact}>
              {t.ctaSecondary}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
