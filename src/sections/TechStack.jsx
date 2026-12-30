import { createRef, lazy, useCallback, useRef, useState } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import TitleHeader from "../components/TitleHeader";
import SceneBoundary from "../components/SceneBoundary";
import useInView from "../hooks/useInView";
import { useReducedMotion, useSmallScreen } from "../hooks/useVisualPreferences";
import { skillGroups, technologies } from "../constants";

const TechScene = lazy(() => import("../components/Models/TechLogos/TechScene"));

const DRAG_SPEED = 0.012; // radians per pixel
const MAX_PITCH = 0.9;
const restingTurn = {
  active: false,
  yaw: 0,
  pitch: 0,
  speed: 0,
  shownYaw: 0,
  shownPitch: 0,
  idle: 0,
};

const TechStack = ({ theme }) => {
  const sectionRef = useRef(null);
  const smallScreen = useSmallScreen();
  const reducedMotion = useReducedMotion();
  // with reduced motion the models are opt-in, and hold still until dragged
  const [optedIn, setOptedIn] = useState(false);
  // the models are only downloaded once the visitor gets close to them
  const [gridRef, isNear] = useInView({ rootMargin: "600px", once: true });
  const [slotRefs] = useState(() => technologies.map(() => createRef()));
  const dragRef = useRef(technologies.map(() => ({ ...restingTurn })));

  // each card shows its flat icon until its 3D model has loaded, or for good if
  // it never does
  const [ready, setReady] = useState({});
  const handleReady = useCallback((name) => setReady((all) => ({ ...all, [name]: true })), []);
  const handleError = useCallback((name) => setReady((all) => ({ ...all, [name]: false })), []);
  const show3D = isNear && !smallScreen && (!reducedMotion || optedIn);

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
    if (!show3D) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    Object.assign(dragRef.current[index], {
      active: true,
      speed: 0,
      x: e.clientX,
      y: e.clientY,
      time: e.timeStamp,
    });
  };
  const moveDrag = (index) => (e) => {
    const turn = dragRef.current[index];
    if (!turn.active) return;
    const yawStep = (e.clientX - turn.x) * DRAG_SPEED;
    const seconds = Math.max(e.timeStamp - turn.time, 8) / 1000;
    turn.yaw += yawStep;
    turn.pitch = gsap.utils.clamp(
      -MAX_PITCH,
      MAX_PITCH,
      turn.pitch + (e.clientY - turn.y) * DRAG_SPEED
    );
    turn.speed = gsap.utils.clamp(-12, 12, turn.speed * 0.6 + (yawStep / seconds) * 0.4);
    Object.assign(turn, { x: e.clientX, y: e.clientY, time: e.timeStamp });
  };
  const endDrag = (index) => (e) => {
    const turn = dragRef.current[index];
    // no throw if the pointer was held still before letting go
    if (e.timeStamp - turn.time > 80) turn.speed = 0;
    turn.active = false;
  };

  return (
    <section ref={sectionRef} id="skills" className="flex-center section-padding">
      <div className="w-full h-full md:px-10">
        <TitleHeader title="Technical Skills" sub="What I build with" />
        {reducedMotion && !smallScreen && !optedIn && (
          <div className="mt-8 flex justify-center">
            <button type="button" className="btn btn-secondary" onClick={() => setOptedIn(true)}>
              Show 3D models
            </button>
          </div>
        )}
        <div ref={gridRef} className="tech-models">
          <ul className="tech-grid">
            {technologies.map(({ name, icon, inkColored }, index) => (
              <li
                key={name}
                className={`tech-card card-border spotlight group ${show3D ? "interactive" : ""}`}
                onPointerDown={startDrag(index)}
                onPointerMove={moveDrag(index)}
                onPointerUp={endDrag(index)}
                onPointerCancel={endDrag(index)}
              >
                <div className="tech-card-animated-bg" />
                <p className="tech-hint" aria-hidden="true">Drag to rotate</p>
                <div className="tech-card-content">
                  <div ref={slotRefs[index]} className="tech-visual">
                    <img
                      src={icon}
                      alt=""
                      draggable="false"
                      className={`${inkColored ? "ink-icon" : ""} ${show3D && ready[name] ? "opacity-0" : ""}`}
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
                  onLight={theme === "light"}
                  ink={theme === "light" ? "#0f172a" : "#ffffff"}
                  still={reducedMotion}
                  onReady={handleReady}
                  onError={handleError}
                />
              </SceneBoundary>
            </div>
          )}
        </div>

        <dl className="tech-pills card-border spotlight relative">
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
