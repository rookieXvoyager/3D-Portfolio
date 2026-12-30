import { Canvas } from "@react-three/fiber";
import useInView from "../hooks/useInView";

// Canvas with a capped pixel ratio that stops rendering while it is off screen
const SceneCanvas = ({ children, ...props }) => {
  const [ref, isVisible] = useInView();

  return (
    <div ref={ref} className="scene-canvas">
      <Canvas dpr={[1, 1.5]} frameloop={isVisible ? "always" : "never"} {...props}>
        {children}
      </Canvas>
    </div>
  );
};

export default SceneCanvas;
