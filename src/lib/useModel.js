import { useGLTF } from "@react-three/drei";

// Serve the Draco decoder from this site (public/draco) instead of Google's CDN
useGLTF.setDecoderPath("/draco/");

export default useGLTF;
