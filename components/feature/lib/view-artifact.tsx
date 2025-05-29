"use client";

import { useRef, useEffect, Suspense, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

type ViewArtifactProps = {
    src: string;
    isMove?: boolean;
    minDistance?: number;
    maxDistance?: number;
    isZoom?: boolean;
    showCircle?: boolean; // New prop to control circle visibility
    circleRadius?: number; // New prop to control circle size
};

const ViewArtifact = ({
    src,
    isMove = true,
    minDistance = 20,
    maxDistance = 30,
    isZoom = false,
    showCircle = false,
    circleRadius = 12
}: ViewArtifactProps) => {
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
                    {showCircle && <WhiteCircle radius={circleRadius} />}
                </Suspense>
                {!isZoom && (
                    <OrbitControls
                        enableDamping
                        dampingFactor={0.05}
                        minDistance={minDistance}
                        maxDistance={maxDistance}
                        target={[0, 0, 0]}
                    />
                )}
                {isZoom && (
                    <ZoomControls
                        minDistance={minDistance}
                        maxDistance={maxDistance}
                    />
                )}
            </Canvas>
        </div>
    );
};

const WhiteCircle = ({ radius }: { radius: number }) => {
    const circleRef = useRef<THREE.Mesh>(null);

    useEffect(() => {
        if (circleRef.current) {
            // Position the circle at the base of the scene
            circleRef.current.rotation.x = -Math.PI / 2; // Rotate to lie flat
            circleRef.current.position.y = -15; // Position at the bottom
            // Scale to create an oval shape (wider on X-axis, narrower on Z-axis)
            circleRef.current.scale.set(1.5, 0.8, 0.8);
        }
    }, []);

    return (
        <mesh ref={circleRef}>
            <ringGeometry args={[radius - 0.1, radius, 228]} />
            <meshBasicMaterial
                color="white"
                transparent
                opacity={0.9}
                side={THREE.DoubleSide}
                depthWrite={false}
            />
        </mesh>
    );
};

const ZoomControls = ({ minDistance, maxDistance }: { minDistance: number, maxDistance: number }) => {
    const { camera, gl, raycaster, scene } = useThree();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const controlsRef = useRef<any>(null);
    const [isAnimating, setIsAnimating] = useState(false);

    const zoomDistance = useRef(minDistance); // Zoom-in distance

    useEffect(() => {
        const handleDoubleClick = (event: MouseEvent) => {
            if (isAnimating || !controlsRef.current) return;

            event.preventDefault();
            setIsAnimating(true);

            const controls = controlsRef.current;

            // Calculate mouse position in normalized device coordinates
            const rect = gl.domElement.getBoundingClientRect();
            const mouse = new THREE.Vector2();
            mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

            // Update raycaster
            raycaster.setFromCamera(mouse, camera);

            // Find intersections with the scene
            const intersects = raycaster.intersectObjects(scene.children, true);

            let targetPoint: THREE.Vector3;

            if (intersects.length > 0) {
                // If we hit something, zoom to that point
                targetPoint = intersects[0].point.clone();
            } else {
                // If no intersection, project the click onto a plane at the current target
                const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
                const planeIntersect = new THREE.Vector3();
                raycaster.ray.intersectPlane(plane, planeIntersect);
                targetPoint = planeIntersect || controls.target.clone();
            }

            // Calculate new camera position
            const direction = new THREE.Vector3();
            direction.subVectors(camera.position, targetPoint).normalize();
            const targetCameraPosition = targetPoint.clone().add(direction.multiplyScalar(zoomDistance.current));

            // Store animation start values
            const startCameraPosition = camera.position.clone();
            const startTarget = controls.target.clone();
            const startTime = Date.now();
            const duration = 800; // Animation duration in ms

            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Smooth easing function
                const easeInOutCubic = (t: number) =>
                    t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

                const easedProgress = easeInOutCubic(progress);

                // Interpolate camera position and target
                camera.position.lerpVectors(startCameraPosition, targetCameraPosition, easedProgress);
                controls.target.lerpVectors(startTarget, targetPoint, easedProgress);
                controls.update();

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    setIsAnimating(false);
                }
            };

            animate();
        };

        gl.domElement.addEventListener('dblclick', handleDoubleClick);

        return () => {
            gl.domElement.removeEventListener('dblclick', handleDoubleClick);
        };
    }, [camera, gl, raycaster, scene, isAnimating]);

    return (
        <OrbitControls
            ref={controlsRef}
            enableDamping
            dampingFactor={0.05}
            minDistance={minDistance}
            maxDistance={maxDistance}
            target={[0, 0, 0]}
        />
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
        camera.position.set(distance * 0, distance * 0.5, distance);
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();

    }, [gltf.scene, camera]);

    useFrame(() => {
        if (isMove && groupRef.current) {
            groupRef.current.rotation.y += 0.003;
        }
    });

    return <group ref={groupRef} position={[0, 0, 0]} />;
}

export default ViewArtifact;
