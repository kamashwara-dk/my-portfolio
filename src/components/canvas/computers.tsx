import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";

import CanvasLoader from "../loader";

type DeviceSize = "mobile" | "tablet" | "desktop";

type ComputersProps = {
  device: DeviceSize;
};

const deviceConfig: Record<DeviceSize, { scale: number; position: [number, number, number]; fov: number }> = {
  mobile: { scale: 0.55, position: [0, -3.2, -2.4], fov: 28 },
  tablet: { scale: 0.65, position: [0, -3.15, -2], fov: 26 },
  desktop: { scale: 0.75, position: [0, -3.25, -1.5], fov: 25 },
};

const Computers = ({ device }: ComputersProps) => {
  const computer = useGLTF("./desktop_pc/scene.gltf");
  const { scale, position } = deviceConfig[device];

  return (
    <mesh>
      <hemisphereLight intensity={0.15} groundColor="black" />
      <pointLight intensity={1} />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <primitive
        object={computer.scene}
        scale={scale}
        position={position}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [device, setDevice] = useState<DeviceSize>("desktop");

  useEffect(() => {
    const updateDevice = () => {
      const width = window.innerWidth;
      if (width < 640) setDevice("mobile");
      else if (width < 1024) setDevice("tablet");
      else setDevice("desktop");
    };

    updateDevice();
    window.addEventListener("resize", updateDevice);
    return () => window.removeEventListener("resize", updateDevice);
  }, []);

  const { fov } = deviceConfig[device];

  return (
    <Canvas
      className="w-full h-full"
      frameloop="demand"
      shadows
      camera={{ position: [20, 3, 5], fov }}
      gl={{ preserveDrawingBuffer: true, alpha: true }}
    >
      {/* Canvas Loader show on fallback */}
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        {/* Show Model */}
        <Computers device={device} />
      </Suspense>

      {/* Preload all */}
      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
