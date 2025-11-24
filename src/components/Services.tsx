import type { Locale } from '../App';

const servicesText: Record<Locale, { title: string; intro: string; items: { title: string; desc: string }[] }> = {
  es: {
    title: 'Servicios',
    intro:
      'Acompañamos a productores, cafeterías y amantes del café en cada etapa del proceso: del grano verde a la taza.',
    items: [
      {
        title: 'Tostado artesanal de microlotes',
        desc: 'Trabajamos con pequeños productor@s de Monteverde y zonas altas de Puntarenas, diseñando perfiles de tueste para resaltar las características únicas de cada finca.',
      },
      {
        title: 'Catación profesional (Q-Grader)',
        desc: 'Catadores certificados evalúan cada lote para garantizar calidad, consistencia y un perfil de sabor adecuado para cafés de especialidad.',
      },
      {
        title: 'Asesoría para productor@s',
        desc: 'Brindamos acompañamiento en procesos naturales, honey y lavados, secado y selección, y preparación de microlotes para competencia o exportación.',
      },
      {
        title: 'Empaquetado y marca personalizada',
        desc: 'Diseñamos empaques elegantes y etiquetas personalizadas para productor@s, marcas privadas y cafeterías.',
      },
    ],
  },
  en: {
    title: 'Services',
    intro:
      'We support farmers, coffee shops and coffee lovers at every stage of the process: from green bean to cup.',
    items: [
      {
        title: 'Artisanal roasting of microlots',
        desc: 'We work with small producers from Monteverde and surrounding highlands, crafting roast profiles that highlight the unique character of each farm.',
      },
      {
        title: 'Professional cupping (Q-Grader)',
        desc: 'Certified cuppers evaluate every lot to ensure quality, consistency and flavor profiles suitable for specialty coffee.',
      },
      {
        title: 'Consulting for producers',
        desc: 'We advise on natural, honey and washed processes, drying and selection, and preparing microlots for competitions or export.',
      },
      {
        title: 'Packaging and custom branding',
        desc: 'We design elegant packaging and custom labels for producers, private labels and coffee shops.',
      },
    ],
  },
};

interface ServicesProps {
  locale: Locale;
}

export const Services = ({ locale }: ServicesProps) => {
  const t = servicesText[locale];

  return (
    <section id="services" className="section container">
      <h2 className="section-title">{t.title}</h2>
      <p className="section-intro">{t.intro}</p>
      <div className="cards-grid">
        {t.items.map(item => (
          <article key={item.title} className="card">
            <div className="card-icon">✔</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
