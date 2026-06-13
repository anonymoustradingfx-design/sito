import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import type * as THREE from 'three'

import productImg from '../assets/prodotto/Graded_shop_the_french_trader-27.webp'

/**
 * Pseudo-3D: nessun render reale del prodotto disponibile, quindi simuliamo
 * profondità con un piano texturizzato che segue il puntatore (tilt smorzato)
 * più un piano-ombra sfalsato dietro — l'effetto "oggetto fisico in vetrina"
 * richiesto dal brief, senza bisogno di un modello 3D vero.
 */
function ProductPlane() {
  const texture = useTexture(productImg)
  const meshRef = useRef<THREE.Mesh>(null)
  const shadowRef = useRef<THREE.Mesh>(null)
  const damped = useRef({ x: 0, y: 0 })
  const { viewport } = useThree()

  const image = texture.image as { width: number; height: number } | undefined
  const aspect = image ? image.width / image.height : 1
  const height = Math.min(viewport.height * 0.74, viewport.width * 0.66)
  const width = height * aspect

  useFrame(({ pointer, clock }) => {
    damped.current.x += (pointer.x - damped.current.x) * 0.055
    damped.current.y += (pointer.y - damped.current.y) * 0.055
    const t = clock.elapsedTime
    const float = Math.sin(t * 0.55) * 0.12

    if (meshRef.current) {
      meshRef.current.rotation.y = damped.current.x * 0.34
      meshRef.current.rotation.x = -damped.current.y * 0.2
      meshRef.current.position.x = damped.current.x * 0.3
      meshRef.current.position.y = float
    }
    if (shadowRef.current) {
      shadowRef.current.position.x = damped.current.x * 0.18
      shadowRef.current.position.y = -0.4 + float * 0.5
    }
  })

  return (
    <>
      <mesh ref={shadowRef} position={[0, -0.4, -1.1]}>
        <planeGeometry args={[width * 1.08, height * 1.08]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.55} />
      </mesh>
      <mesh ref={meshRef}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} />
      </mesh>
    </>
  )
}

export default function ProductScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 32 }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 1.8]}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Suspense fallback={null}>
        <ProductPlane />
      </Suspense>
    </Canvas>
  )
}
