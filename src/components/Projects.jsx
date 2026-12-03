import ProjectCarousel from './ProjectCarousel';

export default function Projects({ intro, projects }) {
  return <section id="projetos" className="projects">
    <div className="wrap projects-head" data-reveal data-parallax data-parallax-speed="-0.08" data-parallax-max="16">
      <span className="eyebrow">{intro.eyebrow}</span>
      <h2>{intro.title}</h2>
      <p>{intro.description}</p>
    </div>

    <ProjectCarousel projects={projects} />
  </section>;
}
