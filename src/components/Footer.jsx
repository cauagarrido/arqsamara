export default function Footer({ studio }) {
  return <footer className="footer">
    <div className="wrap footer-inner">
      <a className="footer-brand" href="#inicio">
        {studio.name}
        <small>{studio.role}</small>
      </a>

      <div className="footer-meta">
        <span>© {new Date().getFullYear()} {studio.name}</span>
        <a href={studio.instagram} target="_blank" rel="noopener noreferrer">Instagram <span aria-hidden="true">↗</span></a>
        <a href="#inicio">Voltar ao início <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>;
}
