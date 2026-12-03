import { useCallback, useEffect, useState } from 'react';
import { asset } from '../lib/asset';
import ProjectModal from './ProjectModal';

const pad = number => String(number).padStart(2, '0');
const slug = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function ProjectCarousel({ category, projects, alt = false }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);
  const project = projects[index];
  const id = category ? slug(category) : 'galeria-projetos';
  const multiple = projects.length > 1;

  useEffect(() => {
    const warm = () => {
      projects.forEach(item => item.images.forEach(source => {
        const image = new Image();
        image.src = asset(source);
      }));
    };

    if ('requestIdleCallback' in window) {
      const handle = window.requestIdleCallback(warm, { timeout: 2600 });
      return () => window.cancelIdleCallback(handle);
    }

    const timer = window.setTimeout(warm, 1600);
    return () => window.clearTimeout(timer);
  }, [projects]);

  if (!project) return null;

  const move = delta => setIndex(current => (current + delta + projects.length) % projects.length);
  const label = project.category || category || 'Projeto';
  const photoCount = project.images.length;

  return <div className={`project-block${alt ? ' project-block--alt' : ''}`} id={id}>
    <div className="wrap">
      <div className="project-showcase" key={project.title}>
        <div className="project-stage" data-parallax data-parallax-speed="0.2" data-parallax-max="28" data-parallax-scale="0.025">
          <button type="button" className="project-media-btn" onClick={() => setSelected(project)}
            aria-label={`Abrir galeria de ${project.title}`}>
            <img src={asset(project.images[0])} alt={project.title} loading="lazy" decoding="async" />
          </button>

          {multiple && <>
            <button type="button" className="stage-arrow stage-arrow--prev" aria-label="Projeto anterior" onClick={() => move(-1)}>←</button>
            <button type="button" className="stage-arrow stage-arrow--next" aria-label="Próximo projeto" onClick={() => move(1)}>→</button>
          </>}
        </div>

        <aside className="project-panel" data-parallax data-parallax-speed="-0.09" data-parallax-max="18">
          <div className="project-panel-top">
            <span className="eyebrow">{label} · {pad(index + 1)} / {pad(projects.length)}</span>
            <h3 className="project-panel-title">{project.title}</h3>
            <p className="project-panel-desc">{project.description}</p>
          </div>

          <div className="project-panel-foot">
            <div className="project-panel-meta">
              <span>{photoCount} {photoCount === 1 ? 'fotografia' : 'fotografias'}</span>
              <button type="button" className="text-link" onClick={() => setSelected(project)}>
                Abrir galeria <span aria-hidden="true">↗</span>
              </button>
            </div>

            {multiple && <div className="carousel-controls">
              <button type="button" aria-label="Projeto anterior" onClick={() => move(-1)}>←</button>
              <button type="button" aria-label="Próximo projeto" onClick={() => move(1)}>→</button>
            </div>}
          </div>
        </aside>
      </div>

      {multiple && <div className="project-rail" data-parallax data-parallax-speed="-0.06" data-parallax-max="14" role="tablist" aria-label="Escolher projeto">
        {projects.map((item, itemIndex) => {
          const active = itemIndex === index;
          return <button key={item.title} type="button" role="tab" aria-selected={active}
            className={`project-rail-item${active ? ' is-active' : ''}`}
            onClick={() => setIndex(itemIndex)}>
            <span className="project-rail-thumb">
              <img src={asset(item.images[0])} alt="" loading="lazy" decoding="async" />
            </span>
            <span className="project-rail-text">
              <small>{pad(itemIndex + 1)}</small>
              <strong>{item.title}</strong>
            </span>
          </button>;
        })}
      </div>}
    </div>

    <ProjectModal project={selected} onClose={close} />
  </div>;
}
