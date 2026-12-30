import useModalDialog from "../hooks/useModalDialog";
import PipelineDiagram from "./PipelineDiagram";
import ProjectLinks from "./ProjectLinks";

// Case study in a native modal <dialog>: the browser handles Escape, keeps focus
// inside, and returns focus to the button that opened it.
const ProjectModal = ({ project, onClose }) => {
  const dialogRef = useModalDialog();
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
            <p className="mt-1 text-muted">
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
          <p className="mb-4">Select a stage to see what it does and why.</p>
          <PipelineDiagram stages={project.pipeline} />
        </section>

        <section>
          <h3>Key Highlights</h3>
          <ul className="list-disc ms-5 space-y-3">
            {project.highlights.map(({ title, text }) => (
              <li key={title}>
                <strong className="text-ink">{title}:</strong> {text}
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
