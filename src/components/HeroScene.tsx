import { Suspense, useRef, type FC } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, useProgress } from "@react-three/drei";
import { Astronaut } from "./Astronaut";
import { useMediaQuery } from "../hooks/use-media-query";
import { useSceneActive } from "../hooks/use-scene-active";

const Loader: FC = () => {
  const { progress } = useProgress();
  return (
    <Html center className="text-xl font-normal text-center">
      {Math.round(progress)}% Loaded
    </Html>
  );
};

const Rig: FC = () => {
  useFrame((state, delta) => {
    const easing = 1 - Math.exp(-delta * 4);
    const camera = state.camera;
    camera.position.x += (state.mouse.x / 10 - camera.position.x) * easing;
    camera.position.y +=
      (1 + state.mouse.y / 10 - camera.position.y) * easing;
    camera.position.z += (3 - camera.position.z) * easing;
  });
  return null;
};

export const HeroScene: FC = () => {
  const isMobile = useMediaQuery("(max-width: 853px)");
  const frame = useRef<HTMLElement>(null);
  const active = useSceneActive({ whenVisible: frame });

  return (
    <figure
      ref={frame}
      className="absolute inset-0"
      style={{ width: "100vw", height: "100vh" }}
    >
      <Canvas
        camera={{ position: [0, 1, 3] }}
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.2} />
        <Suspense fallback={<Loader />}>
          <Float>
            <Astronaut
              scale={isMobile ? 0.23 : undefined}
              position={isMobile ? [0, -1.5, 0] : undefined}
            />
          </Float>
          <Rig />
        </Suspense>
      </Canvas>
    </figure>
  );
};
