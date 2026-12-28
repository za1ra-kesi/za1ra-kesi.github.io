import { I18nProvider, useI18n } from './lib/i18n';
import { ThemeProvider } from './lib/theme';
import Background from './components/Background';
import ScrollProgress from './components/ScrollProgress';
import Cursor from './components/Cursor';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Workshop from './components/Workshop';
import Projects from './components/Projects';
import Research from './components/Research';
import Playground from './components/Playground';
import Contact from './components/Contact';
import Footer from './components/Footer';

function Site() {
  const { t } = useI18n();

  return (
    <>
      <Background />
      <ScrollProgress />
      <Cursor />
      <Header />
      <main className="relative">
        <Hero />
        <Marquee items={t.marquee} variant="em" rotate={-1.4} />
        <About />
        <Workshop />
        <Marquee items={t.marquee} variant="ghost" rotate={1.2} reverse />
        <Projects />
        <Research />
        <Playground />
        <Marquee items={t.marquee} variant="am" rotate={-1} reverse />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <Site />
      </I18nProvider>
    </ThemeProvider>
  );
}
