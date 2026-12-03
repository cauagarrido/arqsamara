import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Studio from './components/Studio';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useReveal from './hooks/useReveal';
import useParallax from './hooks/useParallax';
import portfolio from './data/portfolio.json';

export default function App() {
  useReveal();
  useParallax();

  return <>
    <div className="scroll-progress" aria-hidden="true" />
    <a className="skip" href="#sobre">Pular para o conteúdo</a>
    <Header studio={portfolio} />

    <main>
      <Hero hero={portfolio.hero} />
      <About studio={portfolio} about={portfolio.about} />
      <Studio studioInfo={portfolio.studio} />
      <Projects intro={portfolio.projectsIntro} projects={portfolio.projects} />
    </main>

    <Contact studio={portfolio} contact={portfolio.contact} />
    <Footer studio={portfolio} />
  </>;
}
