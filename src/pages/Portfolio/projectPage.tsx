import { useParams } from "react-router-dom";
import projectsData from "./projects.json";
import styles from "./ProjectPage.module.scss";

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const project = projectsData.projects.find((p) => p.id === id);

  if (!project) {
    return <div className={styles.notFound}>Project niet gevonden</div>;
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{project.title}</h1>

      <div className={styles.meta}>
        <span className={styles.year}>{project.year}</span>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.images}>
        {project.images.map((src) => (
          <img
            key={src}
            src={src}
            alt={project.title}
            className={styles.image}
          />
        ))}
      </div>

      <p className={styles.description}>{project.longDescription}</p>
    </div>
  );
}
