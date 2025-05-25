"use client";

import { useRef, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

type ViewArtifactProps = {
    src: string;
    isMove?: boolean;
};

const ViewArtifact = ({ src, isMove = true }: ViewArtifactProps) => {
    return (
        <div className="w-full h-full cursor-grab">
            <Canvas
                shadows
                camera={{ fov: 75, near: 0.1, far: 1000, position: [0, 0, 10] }}
            >
                {/* Higher ambient light for overall illumination */}
                <ambientLight intensity={2} />
                {/* Multiple directional lights from different angles */}
                <directionalLight
                    position={[10, 10, 10]}
                    intensity={2}
                    castShadow
                    shadow-mapSize-width={2048}
                    shadow-mapSize-height={2048}
                />
                <directionalLight
                    position={[-10, 10, -10]}
                    intensity={2}
                />
                <directionalLight
                    position={[0, -10, 0]}
                    intensity={2}
                />

                <Suspense fallback={null}>
                    <Model src={src} isMove={isMove} />
                </Suspense>
                <OrbitControls
                    enableDamping
                    dampingFactor={0.05}
                    minDistance={20}
                    maxDistance={30}
                    target={[0, 0, 0]}
                />
            </Canvas>
        </div>
    );
};

const Model = ({ src, isMove }: { src: string, isMove: boolean }) => {
    const gltf = useGLTF(src);
    const groupRef = useRef<THREE.Group>(null);
    const { camera } = useThree();

    useEffect(() => {
        if (!groupRef.current || !gltf.scene) return;

        // Clear any existing children
        groupRef.current.clear();

        // Clone the scene to avoid modifying the original
        const modelClone = gltf.scene.clone();

        // Calculate bounding box
        const box = new THREE.Box3().setFromObject(modelClone);
        const center = new THREE.Vector3();
        const size = new THREE.Vector3();

        box.getCenter(center);
        box.getSize(size);

        // Center the model by adjusting its position
        modelClone.position.sub(center);

        // Scale to fit in viewport
        const maxDim = Math.max(size.x, size.y, size.z);
        if (maxDim > 0) {
            const targetSize = 35; // Desired size in world units
            const scale = targetSize / maxDim;
            modelClone.scale.setScalar(scale);
        }

        // Add the centered and scaled model to our group
        groupRef.current.add(modelClone);

        // Position camera appropriately
        const distance = Math.max(size.x, size.y, size.z) * 1.5;
        camera.position.set(distance, distance * 0.5, distance);
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();

    }, [gltf.scene, camera]);

    useFrame(() => {
        if (isMove && groupRef.current) {
            groupRef.current.rotation.y += 0.003;
        }
    });

    return <group ref={groupRef} position={[0, 0, 0]} />;
};

export default ViewArtifact;
