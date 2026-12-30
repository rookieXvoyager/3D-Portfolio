import { useEffect, useRef } from "react";
import ProjectLinks from "./ProjectLinks";

// Case study in a native modal <dialog>: the browser handles Escape, keeps focus
// inside, and returns focus to the button that opened it.
const ProjectModal = ({ project, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    dialogRef.current.showModal();
    root.style.overflow = "hidden";
    root.style.paddingRight = `${scrollbarWidth}px`;
    return () => {
      root.style.overflow = "";
      root.style.paddingRight = "";
    };
  }, []);

  const close = () => dialogRef.current.close();

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      onClose={onClose}
      // the dialog has no padding, so only a backdrop click targets it directly
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="modal-body">
        <header className="modal-header">
          <div>
            <h2 id="project-modal-title" className="text-2xl md:text-3xl font-bold">
              {project.title}
            </h2>
            <p className="mt-1 text-blue-50">
              {project.tagline} · {project.period}
            </p>
          </div>
          <button type="button" className="modal-close" aria-label="Close case study" onClick={close}>
            ✕
          </button>
        </header>

        <section>
          <h3>Overview</h3>
          <p>{project.overview}</p>
        </section>

        <section>
          <h3>Architecture</h3>
          <ol className="flex flex-wrap items-center gap-2 text-sm">
            {project.flow.map((step, index) => (
              <li key={step} className="flex items-center gap-2">
                {index > 0 && <span className="text-blue-50" aria-hidden="true">→</span>}
                <span className="rounded-md border border-blue-100 bg-black-50 px-3 py-1.5">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h3>Key Highlights</h3>
          <ul className="list-disc ms-5 space-y-3">
            {project.highlights.map(({ title, text }) => (
              <li key={title}>
                <strong className="text-white">{title}:</strong> {text}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3>Stack</h3>
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="tag">{tag}</li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap gap-3">
          <ProjectLinks project={project} />
        </div>
      </div>
    </dialog>
  );
};

export default ProjectModal;
