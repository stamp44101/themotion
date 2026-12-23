// Turntable of the image, gold and in plaster (throwaway, to check the modelling).
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import React, {useLayoutEffect} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {Image, useRoom, type Shell} from '../landmarks/traimit/Image';

const Cam: React.FC<{p: [number, number, number]; at: [number, number, number]; fov: number}> = ({p, at, fov}) => {
  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const advance = useThree((s) => s.advance);
  useLayoutEffect(() => {
    cam.position.set(...p);
    cam.fov = fov;
    cam.lookAt(...at);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    advance(performance.now());
  });
  return null;
};
const Body: React.FC<{shell?: Shell}> = ({shell}) => {
  const env = useRoom({key: '#fff1d8', keyK: 6, fill: '#9db8ff', fillK: 1.5, floor: '#b08a50', sky: '#2a2420'});
  return <Image shell={shell} env={env} />;
};
const VIEWS: [[number, number, number], [number, number, number], number, Shell?][] = [
  [[0, 2, 11], [0, 1.95, 0], 25],
  [[6, 2.6, 8], [0, 1.95, 0], 25],
  [[0.7, 2.6, 5], [0, 2.85, 0], 20],
  [[-1.5, 2, 11], [0, 1.95, 0], 25, {mode: 'crack', k: 0.6, glow: 1}],
  [[-2, 2.3, 10.5], [0, 1.95, 0], 25, {mode: 'split', k: 0.5, glow: 1}],
  [[2, 2, 11], [0, 1.95, 0], 25, {mode: 'lay', k: 0.55, glow: 0}],
];
export const TraimitStudy: React.FC = () => {
  const [p, at, fov, shell] = VIEWS[useCurrentFrame()];
  return (
    <AbsoluteFill style={{background: '#56504a'}}>
      <ThreeCanvas width={1000} height={1000} frameloop="never" shadows gl={{antialias: true, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping}}>
        <directionalLight position={[-5, 8, 7]} intensity={2.4} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.02} color="#fff0d8" />
        <hemisphereLight args={['#cfd8ff', '#8a6a48', 0.8]} />
        <Body shell={shell} />
        <Cam p={p} at={at} fov={fov} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
