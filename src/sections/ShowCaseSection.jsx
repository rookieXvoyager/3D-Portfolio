import { useRef, useState } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { projects } from "../constants";
import ProjectPreview from "../components/ProjectPreview";
import ProjectLinks from "../components/ProjectLinks";
import ProjectModal from "../components/ProjectModal";

const ShowCaseSection = () => {
  const sectionRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);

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
            className={`project-card card-border ${project.featured ? "featured" : ""}`}
          >
            <ProjectPreview project={project} />
            <div className="project-content">
              <p className="text-sm text-blue-50">{project.period}</p>
              <h3>
                {project.title} <span className="font-normal text-white-50">— {project.tagline}</span>
              </h3>
              <p className="text-white-50">{project.summary}</p>
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="tag">{tag}</li>
                ))}
              </ul>
              <div className="mt-auto pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="project-details"
                  aria-haspopup="dialog"
                  onClick={() => setActiveProject(project)}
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

      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  );
};

export default ShowCaseSection;
