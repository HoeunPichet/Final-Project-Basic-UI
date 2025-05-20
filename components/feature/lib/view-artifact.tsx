"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

type ViewArtifactProps = {
    src: string;
};

const ViewArtifact = ({ src }: ViewArtifactProps) => {
    const mountRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!mountRef.current) return;

        const width = mountRef.current.clientWidth;
        const height = mountRef.current.clientHeight;

        // Scene Setup
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

        renderer.setSize(width, height);
        mountRef.current.appendChild(renderer.domElement);

        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 2);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 4);
        directionalLight.position.set(10, 10, 10);
        directionalLight.castShadow = true;

        directionalLight.shadow.mapSize.set(width, height);
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 50;
        directionalLight.shadow.camera.left = -10;
        directionalLight.shadow.camera.right = 10;
        directionalLight.shadow.camera.top = 10;
        directionalLight.shadow.camera.bottom = -10;

        scene.add(directionalLight);

        let model: THREE.Object3D | null = null;

        const loader = new GLTFLoader();
        loader.load(
            src,
            (gltf) => {
                model = gltf.scene;
                scene.add(model);

                model.traverse((child) => {
                    if ((child as THREE.Mesh).isMesh) {
                        const mesh = child as THREE.Mesh;
                        mesh.castShadow = true;
                        mesh.receiveShadow = true;
                    }
                });

                model.scale.set(0.5, 0.5, 0.5);
                model.position.set(0, -1, 0);

                centerCameraOnModel(model, camera, renderer, scene);
            },
            undefined,
            (error) => {
                console.error('An error occurred while loading the model:', error);
            }
        );

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.minDistance = 1;
        controls.maxDistance = 30;

        const clock = new THREE.Clock();
        const animate = () => {
            requestAnimationFrame(animate);
            if (model) {
                const elapsedTime = clock.getElapsedTime();
                model.rotation.y = elapsedTime * 0.1;
            }
            controls.update();
            renderer.render(scene, camera);
        };

        animate();

        const handleResize = () => {
            const newWidth = mountRef.current?.clientWidth ?? width;
            const newHeight = mountRef.current?.clientHeight ?? height;
            camera.aspect = newWidth / newHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(newWidth, newHeight);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            if (mountRef.current) {
                mountRef.current.removeChild(renderer.domElement);
            }
        };
    }, [src]);

    return <div ref={mountRef} className='w-full h-full cursor-grab' />;
};

// Utility to center camera
function centerCameraOnModel(
    model: THREE.Object3D,
    camera: THREE.PerspectiveCamera,
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene
) {
    const boundingBox = new THREE.Box3().setFromObject(model);
    const center = new THREE.Vector3();
    boundingBox.getCenter(center);
    const size = new THREE.Vector3();
    boundingBox.getSize(size);

    model.position.sub(center);

    const maxDim = Math.max(size.x, size.y, size.z);
    const fov = camera.fov * (Math.PI / 180);
    const cameraZ = Math.abs(maxDim / 2 / Math.tan(fov / 2));

    camera.position.set(0, 0, cameraZ * 1.5);
    camera.lookAt(new THREE.Vector3(0, 0, 0));

    // Optional: Add bounding box helper
    // const helper = new THREE.Box3Helper(boundingBox, 0xff0000);
    // scene.add(helper);

    renderer.render(scene, camera);
}

export default ViewArtifact;
