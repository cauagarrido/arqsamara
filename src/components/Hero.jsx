import { asset } from '../lib/asset';

export default function Hero({ studio, hero }) {
  return <section className="hero" id="inicio">
    <div className="hero-media" data-parallax data-parallax-mode="hero" data-parallax-speed="0.24" data-parallax-max="140" data-parallax-scale="0.08" role="img" aria-label={hero.alt}
      style={{ backgroundImage: `url(${asset(hero.image)})` }} />

    <div className="hero-inner" data-parallax data-parallax-mode="hero" data-parallax-speed="-0.11" data-parallax-max="72" data-parallax-fade="0.95">
      <span className="eyebrow hero-kicker">{hero.kicker}</span>
      <h1>{hero.title} <em>{hero.titleEm}</em></h1>
      <p className="hero-desc">{hero.description}</p>
      <a className="hero-link" href="#projetos">{hero.cta} <span aria-hidden="true">↓</span></a>
    </div>

    <div className="hero-bottom" data-parallax data-parallax-mode="hero" data-parallax-speed="-0.05" data-parallax-max="36" data-parallax-fade="1.25">
      <span>Projetos residenciais &amp; comerciais</span>
      <a className="hero-scroll" href="#sobre">Role para descobrir</a>
      <a href="#contato">Vamos conversar <span aria-hidden="true">↗</span></a>
    </div>
  </section>;
}
