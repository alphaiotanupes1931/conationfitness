import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, useAnimations, useGLTF } from "@react-three/drei";

const MODEL_URL = "/models/trainer.glb";

function Trainer({ clipName, speed }: { clipName?: string; speed: number }) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(MODEL_URL);
  const { actions, names } = useAnimations(animations, group);

  const clipToPlay = useMemo(() => {
    if (clipName && names.includes(clipName)) return clipName;
    return names[0];
  }, [clipName, names]);

  useEffect(() => {
    // Debug once: see available clip names in console
    // console.log("CLIPS:", names);
  }, [names]);

  useEffect(() => {
    if (!actions || !clipToPlay) return;
    Object.values(actions).forEach((a) => a?.stop());

    const action = actions[clipToPlay];
    if (!action) return;

    action.reset();
    action.setLoop(THREE.LoopRepeat, Infinity);
    action.timeScale = speed;
    action.fadeIn(0.15);
    action.play();

    return () => action.fadeOut(0.1);
  }, [actions, clipToPlay, speed]);

  return (
    <group ref={group} position={[0, -1.1, 0]}>
      <primitive object={scene} />
    </group>
  );
}

export default function TrainerCanvas() {
  const [clip, setClip] = useState<string | undefined>(undefined);
  const [speed, setSpeed] = useState(1);

  return (
    <div className="w-full h-full relative">
      {/* UI overlay */}
      <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-2">
        <button className="btn-accent" onClick={() => setClip(undefined)}>Auto</button>
        <button className="btn-accent" onClick={() => setClip("JumpingJack")}>JumpingJack</button>
        <button className="btn-accent" onClick={() => setClip("Squat")}>Squat</button>
        <button className="btn-accent" onClick={() => setClip("Pushup")}>Pushup</button>

        <button className="btn-accent" onClick={() => setSpeed(0.8)}>0.8x</button>
        <button className="btn-accent" onClick={() => setSpeed(1)}>1.0x</button>
        <button className="btn-accent" onClick={() => setSpeed(1.2)}>1.2x</button>
      </div>

      <Canvas camera={{ position: [0, 1.3, 2.8], fov: 45 }} shadows>
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 5, 2]} intensity={1.2} castShadow />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial />
        </mesh>

        <Suspense fallback={null}>
          <Trainer clipName={clip} speed={speed} />
        </Suspense>

        <OrbitControls target={[0, 0.75, 0]} enablePan={false} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_URL);
