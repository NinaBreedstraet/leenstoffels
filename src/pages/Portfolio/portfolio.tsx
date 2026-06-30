"use client";

import styles from "./Portfolio.module.scss";
import { useNavigate } from "react-router-dom";
import projectsData from "./projects.json";
import { useRef, useEffect, useState, useMemo } from "react";

const ROWS_PER_COLUMN = 2;

export default function Portfolio() {
  const navigate = useNavigate();
  const projects = projectsData.projects;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedWhat, setSelectedWhat] = useState<string | null>(null);

  const whatValues = useMemo(() => {
    return Array.from(new Set(projects.map((p) => p.what)));
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (!selectedWhat) return projects;
    return projects.filter((p) => p.what === selectedWhat);
  }, [selectedWhat, projects]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      el.scrollLeft += e.deltaY + e.deltaX;
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const columns = [];
  for (let i = 0; i < filteredProjects.length; i += ROWS_PER_COLUMN) {
    columns.push(filteredProjects.slice(i, i + ROWS_PER_COLUMN));
  }

  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          gap: "1vw",
          padding: "2vw 5vw 0 5vw",
        }}
      >
        <button
          onClick={() => setSelectedWhat(null)}
          style={{
            padding: "3px 7px",
            width: "fit-content",
            height: "fit-content",
            borderRadius: "20px",
            border: "1px solid #ccc",
            background: selectedWhat === null ? "#333" : "#fff",
            color: selectedWhat === null ? "#fff" : "#333",
            cursor: "url('/images/MuisClick.png'), pointer",
            fontSize: "0.8rem",
          }}
        >
          Alles
        </button>
        {whatValues.map((what) => (
          <button
            key={what}
            onClick={() => setSelectedWhat(what)}
            style={{
              padding: "3px 7px",
              width: "fit-content",
              height: "fit-content",
              borderRadius: "20px",
              border: "1px solid #ccc",
              background: selectedWhat === what ? "#333" : "#fff",
              color: selectedWhat === what ? "#fff" : "#333",
              cursor: "url('/images/MuisClick.png'), pointer",
              fontSize: "0.8rem",
            }}
          >
            {what}
          </button>
        ))}
      </div>
      <div className={styles.scrollWrapper} ref={scrollRef}>
        {columns.map((column, i) => (
          <div className={styles.column} key={i}>
            {column.map((project) => (
              <button
                className={styles.card}
                key={project.id}
                onClick={() => navigate(`/portfolio/${project.id}`)}
              >
                <div className={styles.imageWrapper}>
                  <img
                    src={project.images[0]}
                    className={styles.image}
                    alt={project.title}
                  />
                  <div className={styles.overlay}>
                    <p className={styles.overlayText}>{project.title}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
