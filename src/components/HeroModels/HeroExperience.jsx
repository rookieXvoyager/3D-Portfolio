import { Suspense } from "react";
import { OrbitControls } from "@react-three/drei";

import SceneCanvas from "../SceneCanvas";
import { Room } from "./Room";
import HeroLights from "./HeroLights";
import FitCamera from "./FitCamera";

// How far the room can be turned, in radians. FitCamera frames for these limits,
// so the desk stays inside the canvas at every angle.
const POLAR = Math.PI / 2.2;
const POLAR_RANGE = [Math.PI / 2.6, Math.PI / 2.05];
const AZIMUTH_RANGE = [-Math.PI / 9, Math.PI / 9];

const HeroExperience = () => (
  <SceneCanvas camera={{ position: [0, 0, 15], fov: 35 }}>
    {/* deep blue ambient */}
    <ambientLight intensity={0.2} color="#1a1a40" />
    {/* rotate only: zoom and pan are off so the page keeps scrolling normally */}
    <OrbitControls
      makeDefault
      enablePan={false}
      enableZoom={false}
      minPolarAngle={POLAR_RANGE[0]}
      maxPolarAngle={POLAR_RANGE[1]}
      minAzimuthAngle={AZIMUTH_RANGE[0]}
      maxAzimuthAngle={AZIMUTH_RANGE[1]}
    />

    <Suspense fallback={null}>
      <HeroLights />
      <FitCamera polar={POLAR} polarRange={POLAR_RANGE} azimuthRange={AZIMUTH_RANGE}>
        <group position={[0, -3.5, 0]} rotation={[0, -Math.PI / 4, 0]}>
          <Room />
        </group>
      </FitCamera>
    </Suspense>
  </SceneCanvas>
);

export default HeroExperience;
