"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { fragmentShader } from "./shaders/fragmentShader";
import { vertexShader } from "./shaders/vertexShader";

export function FlowShader() {
    const mesh = useRef<THREE.Mesh>(null);

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uColor1: { value: new THREE.Color("#020305") }, // Near-black base
            uColor2: { value: new THREE.Color("#2a4570") }, // Much brighter, richer navy
            uAccent: { value: new THREE.Color("#8fa3bf") }, // High-contrast silver-blue for grids
        }),
        []
    );

    useFrame((state) => {
        if (mesh.current && (mesh.current.material as THREE.ShaderMaterial).uniforms) {
            (mesh.current.material as THREE.ShaderMaterial).uniforms.uTime.value = state.clock.getElapsedTime();
        }
    });

    return (
        <mesh ref={mesh} scale={[5, 5, 1]}>
            <planeGeometry args={[1, 1, 32, 32]} />
            <shaderMaterial
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
                uniforms={uniforms}
                transparent={true}
            />
        </mesh>
    );
}
