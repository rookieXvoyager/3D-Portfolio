import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Box3, MathUtils, Vector3 } from "three";
import useModel from "../../../lib/useModel";
import SceneCanvas from "../../SceneCanvas";
import { ErrorBoundary } from "../../SceneBoundary";

const FULL_TURN = Math.PI * 2;

// Copies the model with its own materials, so they can be tuned for plain lights
// (metal is black without an environment map) and disposed with the component.
const prepareModel = (scene) => {
  const object = scene.clone();
  const materials = [];

  object.traverse((child) => {
    if (!child.isMesh) return;
    child.material = child.material.clone();
    child.material.metalness = Math.min(child.material.metalness ?? 0, 0.2);
    materials.push(child.material);
  });

  const box = new Box3().setFromObject(object);
  const size = box.getSize(new Vector3());
  const center = box.getCenter(new Vector3());
  return { object, materials, offset: center.negate(), extent: Math.max(size.x, size.y, size.z) };
};

const TechModel = ({ tech, slot, index, drag, ink, still, onReady }) => {
  const { scene } = useModel(tech.modelPath);
  const spinRef = useRef(null);
  const drawnRef = useRef(false);
  const { object, materials, offset, extent } = useMemo(
    () => prepareModel(scene),
    [scene]
  );

  useEffect(() => {
    if (tech.inkColored) materials.forEach((material) => material.color.set(ink));
  }, [materials, tech.inkColored, ink]);

  useEffect(() => () => materials.forEach((material) => material.dispose()), [materials]);

  useFrame(({ clock }, delta) => {
    // hide the flat icon only once the model is really on screen
    if (!drawnRef.current) {
      drawnRef.current = true;
      onReady(tech.name);
    }

    // coast after release, then ease back to the nearest front-facing angle
    const turn = drag.current[index];
    const step = Math.min(delta, 0.05);
    if (!turn.active) {
      turn.yaw += turn.speed * step;
      turn.speed = MathUtils.damp(turn.speed, 0, 2, step);
      if (Math.abs(turn.speed) < 0.4) {
        const front = Math.round(turn.yaw / FULL_TURN) * FULL_TURN;
        turn.yaw = MathUtils.damp(turn.yaw, front, 1.5, step);
        turn.pitch = MathUtils.damp(turn.pitch, 0, 1.5, step);
      }
    }
    turn.shownYaw = MathUtils.damp(turn.shownYaw, turn.yaw, 14, step);
    turn.shownPitch = MathUtils.damp(turn.shownPitch, turn.pitch, 14, step);

    // idle motion, paused while the model is being turned by hand
    const time = clock.elapsedTime + index;
    turn.idle = MathUtils.damp(turn.idle, still || turn.active ? 0 : 1, 4, step);
    spinRef.current.rotation.set(
      0.18 + turn.shownPitch,
      turn.shownYaw + Math.sin(time * 0.8) * 0.55 * turn.idle,
      0
    );
    spinRef.current.position.y = Math.sin(time * 1.2) * extent * 0.03 * turn.idle;
  });

  return (
    <group position={[slot.x, slot.y, 0]} scale={(slot.size * (tech.fit ?? 0.72)) / extent}>
      <group ref={spinRef}>
        <group rotation={tech.rotation}>
          <primitive object={object} position={offset} />
        </group>
      </group>
    </group>
  );
};

// The canvas covers the whole card grid and one world unit is one CSS pixel, so
// each model is simply placed at the center of its card.
const TechModels = ({ technologies, slotRefs, onError, ...props }) => {
  const canvas = useThree((state) => state.gl.domElement);
  const size = useThree((state) => state.size);
  const [slots, setSlots] = useState(null);

  // the browser can take the GPU away; show the flat icons until it is back
  useEffect(() => {
    const names = technologies.map(({ name }) => name);
    const handleLost = () => names.forEach(onError);
    const handleRestored = () => names.forEach(props.onReady);
    canvas.addEventListener("webglcontextlost", handleLost);
    canvas.addEventListener("webglcontextrestored", handleRestored);
    return () => {
      canvas.removeEventListener("webglcontextlost", handleLost);
      canvas.removeEventListener("webglcontextrestored", handleRestored);
    };
  }, [canvas, technologies, onError, props.onReady]);

  useLayoutEffect(() => {
    const area = canvas.getBoundingClientRect();
    setSlots(
      slotRefs.map(({ current }) => {
        const rect = current.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2 - (area.left + area.width / 2),
          y: area.top + area.height / 2 - (rect.top + rect.height / 2),
          size: Math.min(rect.width, rect.height),
        };
      })
    );
  }, [canvas, slotRefs, size.width, size.height]);

  return slots?.map((slot, index) => (
    <ErrorBoundary
      key={technologies[index].name}
      fallback={null}
      onError={() => onError(technologies[index].name)}
    >
      <Suspense fallback={null}>
        <TechModel tech={technologies[index]} slot={slot} index={index} {...props} />
      </Suspense>
    </ErrorBoundary>
  ));
};

// `onLight` lowers the lighting so pale models keep their contrast on white cards
const TechScene = ({ onLight, ...props }) => (
  <SceneCanvas orthographic camera={{ position: [0, 0, 500], zoom: 1, near: 1, far: 1000 }}>
    <ambientLight intensity={onLight ? 0.3 : 0.8} />
    <directionalLight position={[300, 400, 500]} intensity={onLight ? 1.3 : 2} />
    <directionalLight position={[-400, 100, 300]} intensity={onLight ? 0.3 : 1} color="#a9c8ff" />
    <TechModels {...props} />
  </SceneCanvas>
);

export default TechScene;
