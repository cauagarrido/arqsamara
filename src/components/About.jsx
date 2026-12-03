import { asset } from '../lib/asset';

export default function About({ studio, about }) {
  return <section id="sobre" className="about">
    <div className="wrap about-grid">
      <figure className="media-frame" data-reveal data-parallax data-parallax-speed="0.28" data-parallax-max="36" data-parallax-scale="0.03">
        <img src={asset(about.image)} alt={about.imageAlt} loading="lazy" decoding="async" />
        <figcaption className="photo-note" data-parallax data-parallax-speed="-0.14" data-parallax-max="18">{about.imageNote}</figcaption>
      </figure>

      <div className="about-copy" data-reveal data-parallax data-parallax-speed="-0.1" data-parallax-max="22" style={{ '--delay': '120ms' }}>
        <span className="eyebrow">{about.eyebrow}</span>
        <h2>{about.title}</h2>
        {about.paragraphs.map(text => <p key={text}>{text}</p>)}

        <div className="about-byline">
          <img src={asset(studio.portrait)} alt={`Retrato de ${studio.name}`} width="54" height="54" loading="lazy" />
          <span>{studio.name}<small>Arquiteta</small></span>
        </div>

        <a className="text-link" href="#contato">{about.link} <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>;
}
