import { useState } from 'preact/hooks';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export type Locale = 'es' | 'en';
export type Theme = 'light' | 'dark';

export const App = () => {
  const [locale, setLocale] = useState<Locale>('es');
  const [theme, setTheme] = useState<Theme>('dark');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleLocale = () => {
    setLocale(prev => (prev === 'es' ? 'en' : 'es'));
  };

  return (
    <div className={`app theme-${theme}`}>
      <Header
        locale={locale}
        theme={theme}
        onToggleTheme={toggleTheme}
        onToggleLocale={toggleLocale}
      />
      <main>
        <Hero locale={locale} />
        <Services locale={locale} />
        <About locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
};
