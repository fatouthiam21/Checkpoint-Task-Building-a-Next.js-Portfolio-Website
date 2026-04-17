import ProjectCard from "@/components/ProjectCard";

type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
};

async function getProjects(): Promise<Project[]> {
  return [
    {
      id: 1,
      title: "Agriculture Monitoring",
      description: "Une plateforme de suivi de cultures avec visualisation satellite.",
      image: "/culture.png",
    },
    {
      id: 2,
      title: "Showcase Site",
      description: "Un site vitrine moderne réalisé avec WordPress.",
      image: "/site.png",
    },
  ];
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="section">
      <h1 className="section-title">Projets récents</h1>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}