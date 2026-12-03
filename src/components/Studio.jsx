import { asset } from '../lib/asset';

export default function Studio({ studioInfo }) {
  return <section id="escritorio" className="studio">
    <div className="wrap studio-grid">
      <div className="studio-copy" data-reveal data-parallax data-parallax-speed="-0.1" data-parallax-max="22">
        <span className="eyebrow">{studioInfo.eyebrow}</span>
        <h2>{studioInfo.title}</h2>
        {studioInfo.paragraphs.map(text => <p key={text}>{text}</p>)}

        <div className="studio-signature">
          <span>{studioInfo.signature}</span>
          <span>{studioInfo.signatureRole}</span>
        </div>

        <a className="text-link" href="#projetos">Explorar o portfólio <span aria-hidden="true">↓</span></a>
      </div>

      <figure className="media-frame" data-reveal data-parallax data-parallax-speed="0.28" data-parallax-max="36" data-parallax-scale="0.03" style={{ '--delay': '120ms' }}>
        <img src={asset(studioInfo.image)} alt={studioInfo.imageAlt} loading="lazy" decoding="async" />
        <figcaption className="photo-note" data-parallax data-parallax-speed="-0.14" data-parallax-max="18">{studioInfo.imageNote}</figcaption>
      </figure>
    </div>
  </section>;
}
