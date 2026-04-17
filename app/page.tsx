
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="hero">
      <div>
        <p className="section-title">Hello, I’m Fatou 👋</p>
        <h1>Designer de sites web clairs et élégants</h1>
        <h2>Je construis des expériences modernes avec React et Next.js</h2>
        <p>
          Je transforme les idées en pages intuitives et agréables à utiliser. Mon
          objectif est de créer des interfaces nettes, fluides et faciles à explorer.
        </p>
        <div className="hero-actions">
          <Link href="/projects" className="button">
            Voir mes projets
          </Link>
          <Link href="/contact" className="button">
            Contactez-moi
          </Link>
        </div>
      </div>
      <Image
        src="/tof.jpg"
        width={260}
        height={260}
        alt="Portrait de Fatou Thiam"
        className="profile-image"
      />
    </section>
  );
}
