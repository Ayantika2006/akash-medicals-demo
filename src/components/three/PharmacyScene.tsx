import { Component, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { DoubleSide, MathUtils } from 'three'
import type { Group } from 'three'
import { usePrefersReducedMotion, hasWebGLSupport } from '../../utils/environment'

type Vec3 = [number, number, number]

interface DisplayProps {
  animate: boolean
  hovered: boolean
  onHoverChange: (hovered: boolean) => void
}

function MedicalCross({
  position,
  scale = 1,
  color = '#c4f2da',
}: {
  position?: Vec3
  scale?: number
  color?: string
}) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow position={[0, 0, 0]}>
        <boxGeometry args={[0.26, 0.92, 0.16]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.22}
          metalness={0.06}
          clearcoat={0.7}
          clearcoatRoughness={0.2}
          emissive="#1b6b4e"
          emissiveIntensity={0.14}
        />
      </mesh>
      <mesh castShadow position={[0, 0, 0]}>
        <boxGeometry args={[0.92, 0.26, 0.16]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.22}
          metalness={0.06}
          clearcoat={0.7}
          clearcoatRoughness={0.2}
          emissive="#1b6b4e"
          emissiveIntensity={0.14}
        />
      </mesh>
    </group>
  )
}

function MedicineBottle({
  position,
  bodyColor,
  capColor,
  labelColor = '#fffdf9',
  scale = 1,
  rotation = [0, 0, 0],
}: {
  position: Vec3
  bodyColor: string
  capColor: string
  labelColor?: string
  scale?: number
  rotation?: Vec3
}) {
  const radius = 0.32
  const height = 0.92

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow receiveShadow position={[0, height / 2, 0]}>
        <cylinderGeometry args={[radius, radius, height, 22]} />
        <meshPhysicalMaterial
          color={bodyColor}
          roughness={0.2}
          metalness={0.05}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
        />
      </mesh>
      <mesh castShadow position={[0, height + 0.09, 0]}>
        <cylinderGeometry args={[radius * 0.62, radius, 0.18, 22]} />
        <meshPhysicalMaterial
          color={bodyColor}
          roughness={0.22}
          metalness={0.05}
          clearcoat={0.7}
        />
      </mesh>
      <mesh castShadow position={[0, height + 0.21, 0]}>
        <cylinderGeometry args={[radius * 0.62, radius * 0.62, 0.1, 18]} />
        <meshStandardMaterial color={capColor} roughness={0.42} metalness={0.12} />
      </mesh>
      <mesh castShadow position={[0, height + 0.33, 0]}>
        <cylinderGeometry args={[radius * 0.72, radius * 0.72, 0.18, 18]} />
        <meshStandardMaterial color={capColor} roughness={0.32} metalness={0.1} />
      </mesh>
      <mesh position={[0, height * 0.52, 0]}>
        <cylinderGeometry args={[radius + 0.012, radius + 0.012, height * 0.44, 22, 1, true]} />
        <meshStandardMaterial color={labelColor} roughness={0.68} side={DoubleSide} />
      </mesh>
      <mesh position={[0, height * 0.68, radius + 0.014]}>
        <boxGeometry args={[0.28, 0.045, 0.012]} />
        <meshStandardMaterial color={capColor} roughness={0.5} />
      </mesh>
      <group position={[0, height * 0.46, radius + 0.026]} scale={0.18}>
        <MedicalCross color="#188060" />
      </group>
    </group>
  )
}

function MedicineBox({
  position,
  rotation = [0, 0, 0],
  width = 0.76,
  height = 1.18,
  depth = 0.38,
  color = '#faf8f3',
  bandColor = '#c4f2da',
  accentColor = '#0b4d3a',
}: {
  position: Vec3
  rotation?: Vec3
  width?: number
  height?: number
  depth?: number
  color?: string
  bandColor?: string
  accentColor?: string
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={color} roughness={0.46} metalness={0.04} />
      </mesh>
      <mesh position={[0, height * 0.36, depth / 2 + 0.006]}>
        <boxGeometry args={[width * 0.86, height * 0.38, 0.012]} />
        <meshStandardMaterial color={bandColor} roughness={0.58} />
      </mesh>
      <mesh position={[0, height * 0.82, depth / 2 + 0.006]}>
        <boxGeometry args={[width * 0.66, 0.045, 0.012]} />
        <meshStandardMaterial color={accentColor} roughness={0.5} />
      </mesh>
      <group position={[0, height * 0.36, depth / 2 + 0.024]} scale={0.2}>
        <MedicalCross color={accentColor} />
      </group>
    </group>
  )
}

function DisplayPedestal() {
  return (
    <group position={[0, -1.05, 0]}>
      <mesh castShadow receiveShadow position={[0, 0.08, 0]}>
        <cylinderGeometry args={[2.05, 2.2, 0.16, 44]} />
        <meshStandardMaterial color="#05291f" roughness={0.42} metalness={0.18} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.24, 0]}>
        <cylinderGeometry args={[1.82, 1.96, 0.18, 44]} />
        <meshStandardMaterial color="#073b2c" roughness={0.34} metalness={0.16} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.4, 0]}>
        <cylinderGeometry args={[1.64, 1.7, 0.14, 44]} />
        <meshPhysicalMaterial
          color="#11634b"
          roughness={0.28}
          metalness={0.12}
          clearcoat={0.45}
        />
      </mesh>
      <mesh position={[0, 0.48, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.6, 0.024, 8, 44]} />
        <meshStandardMaterial color="#9ce5c2" roughness={0.24} metalness={0.3} />
      </mesh>
    </group>
  )
}

function PharmacyDisplay({ animate, hovered, onHoverChange }: DisplayProps) {
  const groupRef = useRef<Group>(null)
  const crossRef = useRef<Group>(null)
  const { viewport } = useThree()
  const responsiveScale = Math.min(1.05, viewport.width / 4.7)

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const targetScale = responsiveScale * (hovered ? 1.05 : 1)
    groupRef.current.scale.setScalar(
      MathUtils.damp(groupRef.current.scale.x, targetScale, 4, delta),
    )

    if (!animate) {
      groupRef.current.rotation.set(0, -0.18, 0)
      groupRef.current.position.y = 0
      return
    }

    const t = state.clock.elapsedTime
    const targetY = state.pointer.x * 0.3 + Math.sin(t * 0.3) * 0.12 - 0.12
    const targetX = -state.pointer.y * 0.09
    groupRef.current.rotation.y = MathUtils.damp(groupRef.current.rotation.y, targetY, 3, delta)
    groupRef.current.rotation.x = MathUtils.damp(groupRef.current.rotation.x, targetX, 3, delta)
    groupRef.current.position.y = Math.sin(t * 0.7) * 0.045

    if (crossRef.current) {
      crossRef.current.position.y = 1.1 + Math.sin(t * 1.1) * 0.08
      crossRef.current.rotation.y = t * 0.35
    }
  })

  return (
    <group
      ref={groupRef}
      rotation={[0, -0.18, 0]}
      scale={responsiveScale}
      onPointerOver={(event) => {
        event.stopPropagation()
        onHoverChange(true)
      }}
      onPointerOut={(event) => {
        event.stopPropagation()
        onHoverChange(false)
      }}
    >
      <mesh position={[0, 0.25, -1.4]}>
        <torusGeometry args={[1.72, 0.04, 10, 44, Math.PI]} />
        <meshStandardMaterial
          color="#9ce5c2"
          roughness={0.3}
          metalness={0.18}
          transparent
          opacity={0.62}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.13, 0]} receiveShadow>
        <circleGeometry args={[3, 44]} />
        <shadowMaterial transparent opacity={0.3} />
      </mesh>

      <DisplayPedestal />

      <MedicineBox
        position={[-0.76, -0.58, -0.42]}
        rotation={[0, 0.32, 0]}
        width={0.8}
        height={1.22}
        depth={0.4}
      />
      <MedicineBottle
        position={[0.68, -0.58, -0.36]}
        bodyColor="#c4f2da"
        capColor="#0b4d3a"
        scale={1.06}
      />
      <MedicineBottle
        position={[-0.3, -0.58, 0.48]}
        bodyColor="#9ce5c2"
        capColor="#188060"
        scale={0.82}
        rotation={[0, -0.22, 0]}
      />
      <MedicineBottle
        position={[0.94, -0.58, 0.44]}
        bodyColor="#f3d79c"
        capColor="#073b2c"
        scale={0.68}
        rotation={[0, 0.18, 0]}
      />
      <MedicineBox
        position={[0.22, -0.58, 0.9]}
        rotation={[0, -0.36, 0]}
        width={0.62}
        height={0.34}
        depth={0.44}
        color="#0b4d3a"
        bandColor="#c4f2da"
        accentColor="#05291f"
      />

      <group ref={crossRef} position={[0, 1.1, 0.1]}>
        <MedicalCross scale={1.05} />
      </group>
    </group>
  )
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function StaticPreview() {
  return (
    <div
      className="hero-scene__fallback"
      role="img"
      aria-label="Illustration of pharmacy bottles, medicine boxes and a medical cross on a display pedestal"
    >
      <svg viewBox="0 0 420 360" className="hero-scene__fallback-svg" aria-hidden="true">
        <defs>
          <linearGradient id="fallbackBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#11634b" />
            <stop offset="100%" stopColor="#05291f" />
          </linearGradient>
          <linearGradient id="mintGlass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9ce5c2" />
            <stop offset="100%" stopColor="#e4f9ee" />
          </linearGradient>
        </defs>
        <rect width="420" height="360" rx="28" fill="url(#fallbackBg)" />
        <ellipse cx="210" cy="305" rx="155" ry="26" fill="#05291f" opacity="0.5" />
        <path d="M120 205a90 90 0 0 1 180 0" fill="none" stroke="#9ce5c2" strokeWidth="3" opacity="0.5" />
        <ellipse cx="210" cy="282" rx="150" ry="32" fill="#0b4d3a" />
        <ellipse cx="210" cy="268" rx="132" ry="26" fill="#11634b" />
        <ellipse cx="210" cy="258" rx="118" ry="20" fill="#e4f9ee" opacity="0.16" />
        <rect x="122" y="148" width="68" height="108" rx="6" fill="#faf8f3" />
        <rect x="130" y="178" width="52" height="48" rx="3" fill="#c4f2da" />
        <rect x="239" y="154" width="48" height="102" rx="12" fill="url(#mintGlass)" />
        <rect x="248" y="138" width="30" height="20" rx="4" fill="#0b4d3a" />
        <rect x="243" y="188" width="40" height="38" rx="2" fill="#fffdf9" />
        <rect x="176" y="184" width="42" height="72" rx="10" fill="#9ce5c2" />
        <rect x="184" y="170" width="26" height="16" rx="4" fill="#188060" />
        <rect x="180" y="206" width="34" height="30" rx="2" fill="#fffdf9" />
        <g fill="#9ce5c2" transform="translate(210 78)">
          <rect x="-10" y="-30" width="20" height="60" rx="4" />
          <rect x="-30" y="-10" width="60" height="20" rx="4" />
        </g>
        <g fill="#188060">
          <rect x="148" y="194" width="8" height="24" rx="2" />
          <rect x="140" y="202" width="24" height="8" rx="2" />
          <rect x="255" y="199" width="8" height="20" rx="2" />
          <rect x="249" y="205" width="20" height="8" rx="2" />
        </g>
      </svg>
      <span className="hero-scene__fallback-note">Static pharmacy preview · 3D unavailable</span>
    </div>
  )
}

export function PharmacyScene() {
  const reducedMotion = usePrefersReducedMotion()
  const [webgl, setWebgl] = useState<boolean | null>(null)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    setWebgl(hasWebGLSupport())
  }, [])

  const fallback = <StaticPreview />

  if (webgl === false) return fallback

  return (
    <div
      className={`hero-canvas${hovered ? ' hero-canvas--interactive' : ''}`}
      aria-label="Interactive 3D pharmacy display with medicine bottles, boxes, a medical cross and a display pedestal"
      role="img"
    >
      <SceneErrorBoundary fallback={fallback}>
        <Canvas
          shadows="soft"
          dpr={[1, 1.5]}
          frameloop={reducedMotion ? 'demand' : 'always'}
          camera={{ position: [0, 0.55, 5.5], fov: 38 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          fallback={fallback}
        >
          <ambientLight intensity={0.8} color="#e9fbf2" />
          <hemisphereLight args={['#e4f9ee', '#05291f', 0.85]} />
          <directionalLight
            position={[3.8, 6.5, 4.5]}
            intensity={2.1}
            color="#fff8ea"
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-camera-near={0.5}
            shadow-camera-far={18}
            shadow-camera-left={-3.5}
            shadow-camera-right={3.5}
            shadow-camera-top={3.5}
            shadow-camera-bottom={-3.5}
            shadow-bias={-0.0005}
          />
          <pointLight position={[-3.2, 2.2, 2]} intensity={14} color="#9ce5c2" distance={10} />
          <PharmacyDisplay
            animate={!reducedMotion}
            hovered={hovered}
            onHoverChange={setHovered}
          />
        </Canvas>
      </SceneErrorBoundary>
      <div className="hero-scene__hint">
        <span className="hero-scene__hint-dot" />
        {reducedMotion ? '3D display · reduced motion' : 'Move your pointer to explore'}
      </div>
    </div>
  )
}
