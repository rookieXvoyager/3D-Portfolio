// Screenshots live in src/assets/projects and are matched by project id, e.g.
// nazariq.png. A project without one gets a drawn preview of its pipeline.
const screenshots = Object.fromEntries(
  Object.entries(
    import.meta.glob("../assets/projects/*.{png,jpg,jpeg,webp}", {
      eager: true,
      import: "default",
      query: "?url",
    })
  ).map(([path, url]) => [path.split("/").pop().replace(/\.\w+$/, ""), url])
);

const ProjectPreview = ({ project }) => {
  const screenshot = screenshots[project.id];

  if (screenshot) {
    return (
      <div className="project-preview">
        <img src={screenshot} alt={`${project.title} screenshot`} loading="lazy" />
      </div>
    );
  }

  return (
    <div className="project-preview flex flex-col max-md:aspect-auto" aria-hidden="true">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-line">
        <span className="size-2.5 rounded-full bg-raised" />
        <span className="size-2.5 rounded-full bg-raised" />
        <span className="size-2.5 rounded-full bg-raised" />
        <span className="ml-3 text-xs text-muted">{project.title}</span>
      </div>
      <ol className="flex-1 flex flex-col justify-center gap-2 px-6 md:px-10 py-4">
        {project.pipeline.map(({ label }, index) => (
          <li
            key={label}
            className="flex items-center gap-3 rounded-md border border-line-strong bg-raised px-3 py-1.5 text-xs md:text-sm text-soft"
          >
            <span className="text-muted tabular-nums">{index + 1}</span>
            {label}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default ProjectPreview;
