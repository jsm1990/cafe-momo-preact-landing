import type { Locale } from '../App';

const aboutText: Record<
  Locale,
  { title: string; who: string; missionTitle: string; mission: string; processTitle: string; process: string[]; diffTitle: string; diff: string[] }
> = {
  es: {
    title: 'Nosotros',
    who:
      'Café Momo nació en Monteverde, un lugar conocido por su biodiversidad, su neblina y la calidad excepcional de sus cafés de altura. Somos una pequeña tostadora familiar que trabaja de cerca con fincas locales y proyectos comunitarios, pagando lo justo y tostando con respeto.',
    missionTitle: 'Nuestra misión',
    mission:
      'Que cada taza represente el esfuerzo de productor@s que, con poca tierra pero mucha pasión, están creando cafés de clase mundial. Creemos en el comercio transparente, el impacto local y el trabajo hecho a mano.',
    processTitle: 'Nuestro proceso',
    process: [
      'Selección del café: visitamos fincas, evaluamos el grano verde y escogemos microlotes con trazabilidad total.',
      'Catación constante: definimos el mejor perfil de tueste para cada lote y garantizamos consistencia.',
      'Tostado artesanal: tostamos en pequeñas cantidades, ajustando curvas según humedad, densidad y variedad.',
      'Empaque fresco: sellamos cada bolsa con válvula desgasificadora para preservar aromas y sabor.',
    ],
    diffTitle: 'Lo que nos diferencia',
    diff: [
      'Trabajo directo con pequeños productor@s de Monteverde y alrededores.',
      'Perfiles de tueste creados lote por lote.',
      'Catación profesional con estándares Q.',
      'Transparencia en origen y precios.',
      'Enfoque en procesos sostenibles y microlotes de calidad.',
    ],
  },
  en: {
    title: 'About us',
    who:
      'Café Momo was born in Monteverde, a place known for its biodiversity, misty forests and exceptional high-altitude coffees. We are a small family roastery working closely with local farms and community projects, paying fairly and roasting with respect.',
    missionTitle: 'Our mission',
    mission:
      'We want every cup to represent the effort of small producers who, with little land but a lot of passion, are creating world‑class coffees. We believe in transparent trade, local impact and handcrafted work.',
    processTitle: 'Our process',
    process: [
      'Coffee selection: we visit farms, evaluate green coffee and choose microlots with full traceability.',
      'Ongoing cupping: we define the best roast profile for each lot and ensure consistency.',
      'Artisanal roasting: we roast in small batches, adjusting curves according to humidity, density and variety.',
      'Fresh packaging: we seal each bag with a degassing valve to preserve aroma and flavor.',
    ],
    diffTitle: 'What makes us different',
    diff: [
      'Direct work with small producers from Monteverde and nearby regions.',
      'Roast profiles created lot by lot.',
      'Professional cupping under Q standards.',
      'Transparency in origin and pricing.',
      'Focus on sustainable processes and quality microlots.',
    ],
  },
};

interface AboutProps {
  locale: Locale;
}

export const About = ({ locale }: AboutProps) => {
  const t = aboutText[locale];

  return (
    <section id="about" className="section container">
      <h2 className="section-title">{t.title}</h2>
      <div className="about-grid">
        <div className="about-block">
          <h3>{locale === 'es' ? 'Quiénes somos' : 'Who we are'}</h3>
          <p>{t.who}</p>
        </div>

        <div className="about-block">
          <h3>{t.missionTitle}</h3>
          <p>{t.mission}</p>
        </div>

        <div className="about-block">
          <h3>{t.processTitle}</h3>
          <ul>
            {t.process.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="about-block">
          <h3>{t.diffTitle}</h3>
          <ul>
            {t.diff.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
