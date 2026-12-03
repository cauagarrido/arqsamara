import { useEffect, useRef, useState } from 'react';
import { asset } from '../lib/asset';

export default function ProjectModal({ project, onClose }) {
  const dialog = useRef(null);
  const [view, setView] = useState(0);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!project) return;
    setView(0);
    const node = dialog.current;
    if (node && !node.open) {
      node.showModal();
      document.body.classList.add('modal-open');
    }
  }, [project]);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    const handleClose = () => {
      document.body.classList.remove('modal-open');
      closeRef.current();
    };
    node.addEventListener('close', handleClose);
    return () => {
      node.removeEventListener('close', handleClose);
      document.body.classList.remove('modal-open');
    };
  }, [project]);

  if (!project) return null;

  const count = project.images.length;
  const move = delta => setView(current => (current + delta + count) % count);

  const onKeyDown = event => {
    if (count < 2) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
    }
  };

  return <dialog ref={dialog} className="modal" aria-labelledby="modal-title"
    onKeyDown={onKeyDown} onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
    <div className="modal-panel">
      <button className="modal-close" type="button" autoFocus aria-label="Fechar projeto" onClick={() => dialog.current.close()}>×</button>

      <div className="modal-gallery">
        <img className="modal-main-image" src={asset(project.images[view])} alt={`${project.title} — imagem ${view + 1} de ${count}`} />
        {count > 1 && <div className="modal-thumbnails" aria-label="Miniaturas do projeto">
          {project.images.map((image, index) => <button key={image} type="button" aria-label={`Ver imagem ${index + 1}`}
            aria-pressed={index === view} onClick={() => setView(index)}>
            <img src={asset(image)} alt="" loading="lazy" />
          </button>)}
        </div>}
      </div>

      <div className="modal-copy">
        <span className="eyebrow">{project.category}</span>
        <h2 id="modal-title">{project.title}</h2>
        <p>{project.description}</p>

        {count > 1 && <div className="modal-arrows">
          <button type="button" onClick={() => move(-1)} aria-label="Imagem anterior">←</button>
          <button type="button" onClick={() => move(1)} aria-label="Próxima imagem">→</button>
          <span className="modal-count" aria-live="polite">{view + 1} / {count}</span>
        </div>}

        <a className="text-link modal-link" href={project.url} target="_blank" rel="noopener noreferrer">
          Publicação original <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </dialog>;
}
