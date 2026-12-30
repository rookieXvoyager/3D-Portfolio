import SocialIcon from "./SocialIcon";

const ProjectLinks = ({ project }) => (
  <>
    {project.liveUrl && (
      <a className="project-link btn btn-secondary" href={project.liveUrl} target="_blank" rel="noreferrer">
        Live Demo <span aria-hidden="true">↗</span>
        <span className="sr-only"> of {project.title}</span>
      </a>
    )}
    <a className="project-link btn btn-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
      <SocialIcon name="github" className="size-4" /> GitHub
      <span className="sr-only"> repository for {project.title}</span>
    </a>
  </>
);

export default ProjectLinks;
