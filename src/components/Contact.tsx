import type { Locale } from '../App';

const contactText: Record<Locale, { title: string; intro: string; whatsappLabel: string; whatsappHelp: string; locationTitle: string; location: string; emailTitle: string; email: string }> = {
  es: {
    title: 'Contacto',
    intro:
      '¿Tenés una finca y querés tostar tu café? ¿Sos una cafetería buscando un café exclusivo? ¿O simplemente querés probar algo diferente?',
    whatsappLabel: 'Escribinos por WhatsApp',
    whatsappHelp: 'Atendemos de lunes a viernes, de 9:00 a.m. a 5:00 p.m.',
    locationTitle: 'Ubicación',
    location: 'Monteverde, Puntarenas, Costa Rica. Tostamos bajo pedido y coordinamos entregas en la zona o envíos nacionales.',
    emailTitle: 'Correo electrónico',
    email: 'contacto@cafemomo.cr',
  },
  en: {
    title: 'Contact',
    intro:
      'Do you have a farm and want to roast your own coffee? Are you a coffee shop looking for an exclusive coffee? Or do you simply want to try something different?',
    whatsappLabel: 'Write us on WhatsApp',
    whatsappHelp: 'We answer Monday to Friday, from 9:00 a.m. to 5:00 p.m.',
    locationTitle: 'Location',
    location: 'Monteverde, Puntarenas, Costa Rica. We roast to order and arrange local deliveries or national shipping.',
    emailTitle: 'Email',
    email: 'contacto@cafemomo.cr',
  },
};

interface ContactProps {
  locale: Locale;
}

export const Contact = ({ locale }: ContactProps) => {
  const t = contactText[locale];
  const whatsappNumber = '+50683106988';
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`;

  return (
    <section id="contact" className="section container">
      <h2 className="section-title">{t.title}</h2>
      <p className="section-intro">{t.intro}</p>

      <div className="contact-grid">
        <div className="contact-card">
          <h3>{t.whatsappLabel}</h3>
          <p>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="whatsapp-link">
              WhatsApp: {whatsappNumber}
            </a>
          </p>
          <p className="muted">{t.whatsappHelp}</p>
        </div>

        <div className="contact-card">
          <h3>{t.emailTitle}</h3>
          <p>
            <a href="mailto:contacto@cafemomo.cr">contacto@cafemomo.cr</a>
          </p>
        </div>

        <div className="contact-card">
          <h3>{t.locationTitle}</h3>
          <p>{t.location}</p>
        </div>
      </div>
    </section>
  );
};
