import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { projects } from "../constants";
import ProjectPreview from "../components/ProjectPreview";
import ProjectLinks from "../components/ProjectLinks";

const ShowCaseSection = ({ onOpenProject }) => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.utils.toArray(".project-card").forEach((card) => {
        gsap.from(card, {
          y: 50,
          opacity: 0,
          duration: 1,
          scrollTrigger: { trigger: card, start: "top bottom-=100" },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="work" className="app-showcase">
      <h2 className="sr-only">Projects</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <article
            key={project.id}
            className={`project-card card-border spotlight ${project.featured ? "featured" : ""}`}
          >
            <ProjectPreview project={project} />
            <div className="project-content">
              <p className="text-sm text-muted">{project.period}</p>
              <h3>
                {project.title} <span className="font-normal text-soft">— {project.tagline}</span>
              </h3>
              <p className="text-soft">{project.summary}</p>
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="tag">{tag}</li>
                ))}
              </ul>
              <div className="mt-auto pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="project-details btn btn-primary"
                  aria-haspopup="dialog"
                  onClick={() => onOpenProject(project)}
                >
                  View Details / Architecture
                  <span className="sr-only"> for {project.title}</span>
                </button>
                <ProjectLinks project={project} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ShowCaseSection;
