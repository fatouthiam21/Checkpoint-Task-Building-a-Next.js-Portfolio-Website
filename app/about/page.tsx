export default function About() {
  return (
    <section className="section">
      <div>
        <h1 className="section-title">À propos de moi</h1>
        <p>
          Ingénieure de conception en génie logicielle, je suis passionnée par la
          création d'interfaces claires et performantes. J'aime concevoir des sites qui
          rendent l'expérience utilisateur simple et agréable.
        </p>
      </div>

      <div>
        <h2 className="section-title">Compétences</h2>
        <ul className="skills-list">
          <li>React.js</li>
          <li>Next.js</li>
          <li>JavaScript</li>
          <li>Python / FastAPI</li>
          <li>SQL</li>
        </ul>
      </div>
    </section>
  );
}