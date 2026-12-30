import { useLayoutEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { Box3, MathUtils, Spherical, Vector3 } from "three";

const WORLD_UP = new Vector3(0, 1, 0);

// World-space bounding-box corners of every mesh under `root`. Tighter than one
// box around the whole model, which has a lot of empty space once it is rotated.
const getMeshCorners = (root) => {
  const corners = [];
  root.updateWorldMatrix(true, true);
  root.traverse(({ isMesh, geometry, matrixWorld }) => {
    if (!isMesh) return;
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    const { min, max } = geometry.boundingBox;
    for (const x of [min.x, max.x])
      for (const y of [min.y, max.y])
        for (const z of [min.z, max.z])
          corners.push(new Vector3(x, y, z).applyMatrix4(matrixWorld));
  });
  return corners;
};

// Smallest camera distance at which every corner stays in view from each of the
// given viewing directions.
const getFitDistance = (corners, center, directions, fov, aspect) => {
  const tanY = Math.tan(MathUtils.degToRad(fov) / 2);
  const tanX = tanY * aspect;
  const right = new Vector3();
  const up = new Vector3();
  const offset = new Vector3();
  let distance = 0;

  for (const direction of directions) {
    right.crossVectors(WORLD_UP, direction).normalize();
    up.crossVectors(direction, right);

    for (const corner of corners) {
      offset.subVectors(corner, center);
      const depth = offset.dot(direction);
      distance = Math.max(
        distance,
        depth + Math.abs(offset.dot(right)) / tanX,
        depth + Math.abs(offset.dot(up)) / tanY
      );
    }
  }

  return distance;
};

// Centers the camera on its children and backs it off just far enough that they
// stay fully framed at any canvas size and at every angle OrbitControls allows.
const FitCamera = ({ children, polar, polarRange, azimuthRange, margin = 1.04 }) => {
  const groupRef = useRef(null);
  const camera = useThree((state) => state.camera);
  const controls = useThree((state) => state.controls);
  const size = useThree((state) => state.size);
  const [minPolar, maxPolar] = polarRange;
  const [minAzimuth, maxAzimuth] = azimuthRange;

  useLayoutEffect(() => {
    if (!controls || !size.width || !size.height) return;

    const corners = getMeshCorners(groupRef.current);
    const center = new Box3().setFromPoints(corners).getCenter(new Vector3());
    const toDirection = (phi, theta) =>
      new Vector3().setFromSpherical(new Spherical(1, phi, theta));

    const directions = [minPolar, polar, maxPolar].flatMap((phi) =>
      [minAzimuth, 0, maxAzimuth].map((theta) => toDirection(phi, theta))
    );
    const distance =
      getFitDistance(corners, center, directions, camera.fov, size.width / size.height) * margin;

    camera.position.copy(center).addScaledVector(toDirection(polar, 0), distance);
    controls.target.copy(center);
    controls.update();
  }, [camera, controls, size.width, size.height, polar, minPolar, maxPolar, minAzimuth, maxAzimuth, margin]);

  return <group ref={groupRef}>{children}</group>;
};

export default FitCamera;
