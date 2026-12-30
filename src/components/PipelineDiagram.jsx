import { useState } from "react";

const StageDetail = ({ stage, ...props }) => (
  <div className="pipeline-detail" {...props}>
    <dl>
      <dt>Role</dt>
      <dd>{stage.role}</dd>
      <dt>Stack</dt>
      <dd>{stage.stack}</dd>
      <dt>Trade-off</dt>
      <dd>{stage.tradeoff}</dd>
    </dl>
  </div>
);

// Click a stage to read about it. The explanation opens right under the stage
// when they are stacked, and under the whole row on wide screens.
const PipelineDiagram = ({ stages }) => {
  const [selected, setSelected] = useState(0);

  return (
    <div>
      <ol className="pipeline">
        {stages.map((stage, index) => (
          <li key={stage.label}>
            <button
              type="button"
              className="pipeline-stage"
              aria-expanded={index === selected}
              onClick={() => setSelected(index)}
            >
              {stage.label}
            </button>
            {index === selected && (
              <div className="md:hidden mt-2">
                <StageDetail stage={stage} />
              </div>
            )}
          </li>
        ))}
      </ol>
      <div className="hidden md:block mt-4" aria-live="polite">
        <StageDetail stage={stages[selected]} />
      </div>
    </div>
  );
};

export default PipelineDiagram;
