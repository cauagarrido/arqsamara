import { useEffect, useRef, useState } from 'react';

const links = [
  ['Sobre mim', 'sobre'],
  ['O escritório', 'escritorio'],
  ['Projetos', 'projetos'],
];

export default function Header({ studio }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = event => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return <header className="site-header">
    <div className="topbar">
      <a className="brand" href="#inicio" aria-label={`${studio.name}, início`}>
        <span className="brand-name">{studio.name}</span>
        <span className="brand-role">{studio.role}</span>
      </a>

      <button ref={toggle} className="menu-toggle" type="button"
        aria-expanded={open} aria-controls="menu-principal" onClick={() => setOpen(value => !value)}>
        <span>{open ? 'Fechar' : 'Menu'}</span><span aria-hidden="true" />
      </button>

      <nav id="menu-principal" className={`nav${open ? ' nav-open' : ''}`} aria-label="Navegação principal">
        {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contato" onClick={() => setOpen(false)}>Vamos conversar ↗</a>
      </nav>
    </div>
  </header>;
}
