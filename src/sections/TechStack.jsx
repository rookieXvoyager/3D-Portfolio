import { createRef, lazy, useCallback, useRef, useState } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import TitleHeader from "../components/TitleHeader";
import SceneBoundary from "../components/SceneBoundary";
import useInView from "../hooks/useInView";
import usePlainVisuals from "../hooks/usePlainVisuals";
import { skillGroups, technologies } from "../constants";

const TechScene = lazy(() => import("../components/Models/TechLogos/TechScene"));

const TechStack = () => {
  const sectionRef = useRef(null);
  const plainVisuals = usePlainVisuals();
  // the models are only downloaded once the visitor gets close to them
  const [gridRef, isNear] = useInView({ rootMargin: "600px", once: true });
  const [slotRefs] = useState(() => technologies.map(() => createRef()));
  const dragRef = useRef(technologies.map(() => ({ active: false, target: 0, angle: 0 })));

  // each card shows its flat icon until its 3D model has loaded, or for good if
  // it never does
  const [ready, setReady] = useState({});
  const handleReady = useCallback((name) => setReady((all) => ({ ...all, [name]: true })), []);
  const handleError = useCallback((name) => setReady((all) => ({ ...all, [name]: false })), []);
  const show3D = isNear && !plainVisuals;

  useGSAP(
    () => {
      ["tech-models", "tech-pills"].forEach((name) => {
        gsap.from(`.${name}`, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: `.${name}`, start: "top 85%" },
        });
      });
    },
    { scope: sectionRef }
  );

  const startDrag = (index) => (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current[index].active = true;
  };
  const moveDrag = (index) => (e) => {
    const turn = dragRef.current[index];
    if (turn.active) turn.target += e.movementX * 0.015;
  };
  const endDrag = (index) => () => {
    dragRef.current[index].active = false;
  };

  return (
    <section ref={sectionRef} id="skills" className="flex-center section-padding">
      <div className="w-full h-full md:px-10">
        <TitleHeader title="Technical Skills" sub="What I build with" />
        <div ref={gridRef} className="tech-models">
          <ul className="tech-grid">
            {technologies.map(({ name, icon }, index) => (
              <li
                key={name}
                className={`tech-card card-border group ${show3D ? "interactive" : ""}`}
                onPointerDown={startDrag(index)}
                onPointerMove={moveDrag(index)}
                onPointerUp={endDrag(index)}
                onPointerCancel={endDrag(index)}
              >
                <div className="tech-card-animated-bg" />
                <div className="tech-card-content">
                  <div ref={slotRefs[index]} className="tech-visual">
                    <img
                      src={icon}
                      alt=""
                      draggable="false"
                      className={show3D && ready[name] ? "opacity-0" : ""}
                    />
                  </div>
                  <h3>{name}</h3>
                </div>
              </li>
            ))}
          </ul>
          {show3D && (
            <div className="tech-canvas" aria-hidden="true">
              <SceneBoundary fallback={null}>
                <TechScene
                  technologies={technologies}
                  slotRefs={slotRefs}
                  drag={dragRef}
                  onReady={handleReady}
                  onError={handleError}
                />
              </SceneBoundary>
            </div>
          )}
        </div>

        <dl className="tech-pills card-border">
          {skillGroups.map(({ name, skills }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li key={skill} className="tag">{skill}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default TechStack;
