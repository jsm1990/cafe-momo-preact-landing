import type { Locale } from '../App';

const footerText: Record<Locale, string> = {
  es: 'Café Momo · Tostadora de especialidad de Monteverde. Apoyamos a pequeños productor@s y elaboramos cafés que cuentan historias.',
  en: 'Café Momo · Specialty roastery from Monteverde. We support small producers and craft coffees that tell stories.',
};

interface FooterProps {
  locale: Locale;
}

export const Footer = ({ locale }: FooterProps) => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>{footerText[locale]}</p>
        <p className="muted">© 2025 Café Momo. All rights reserved.</p>
      </div>
    </footer>
  );
};
