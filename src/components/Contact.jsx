export default function Contact({ studio, contact }) {
  return <section id="contato" className="contact">
    <div className="wrap" data-reveal data-parallax data-parallax-speed="-0.12" data-parallax-max="24">
      <span className="eyebrow">{contact.eyebrow}</span>
      <h2>{contact.title}</h2>
      <p>{contact.description}</p>

      <div className="contact-actions">
        <a className="contact-button" href={studio.contact} target="_blank" rel="noopener noreferrer">
          {contact.cta} <span aria-hidden="true">↗</span>
        </a>
        <a className="contact-instagram" href={studio.instagram} target="_blank" rel="noopener noreferrer">
          @arqsamara <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </section>;
}
