import Image from "next/image";

type Project = {
  title: string;
  description: string;
  image: string;
};

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  return (
    <article className="project-card">
      <Image
        src={project.image}
        width={360}
        height={210}
        alt={project.title}
        className="project-image"
      />
      <h2>{project.title}</h2>
      <p>{project.description}</p>
    </article>
  );
}