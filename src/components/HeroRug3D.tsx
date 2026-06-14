import { Suspense, useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree, useLoader } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// ── Rug geometry ──────────────────────────────────────────────────────────────
const RW = 3.6;
const RH = 2.6;

// ── 4-way mirror helper ───────────────────────────────────────────────────────
function mirrorDraw(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cropW: number,
  cropH: number,
  fullSize: number,
  halfSize: number,
) {
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // top-left original
  ctx.drawImage(img, 0, 0, cropW, cropH, 0, 0, halfSize, halfSize);

  // top-right — flip X
  ctx.save(); ctx.translate(fullSize, 0); ctx.scale(-1, 1);
  ctx.drawImage(img, 0, 0, cropW, cropH, 0, 0, halfSize, halfSize); ctx.restore();

  // bottom-left — flip Y
  ctx.save(); ctx.translate(0, fullSize); ctx.scale(1, -1);
  ctx.drawImage(img, 0, 0, cropW, cropH, 0, 0, halfSize, halfSize); ctx.restore();

  // bottom-right — flip X + Y
  ctx.save(); ctx.translate(fullSize, fullSize); ctx.scale(-1, -1);
  ctx.drawImage(img, 0, 0, cropW, cropH, 0, 0, halfSize, halfSize); ctx.restore();
}

// ── Texture builder ──────────────────────────────────────────────────────────
// Returns both the THREE texture AND its backing canvas so we can blend later.
interface RugTextures {
  colorCanvas: HTMLCanvasElement;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
}

function buildRealRugTextures(img: HTMLImageElement): RugTextures {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;

  // Crop: top-left 45 % × 40 % — safely above any text overlays
  const cropW = iw * 0.45;
  const cropH = ih * 0.40;

  // ── Color canvas 1024 × 1024 ────────────────────────────────────────────
  const COLOR_SIZE = 1024;
  const cv = document.createElement('canvas');
  cv.width = COLOR_SIZE; cv.height = COLOR_SIZE;
  const cc = cv.getContext('2d')!;
  mirrorDraw(cc, img, cropW, cropH, COLOR_SIZE, COLOR_SIZE / 2);

  // Subtle gold framing
  const M = 18;
  cc.strokeStyle = 'rgba(80,52,8,0.28)';
  cc.lineWidth = 5;
  cc.strokeRect(M, M, COLOR_SIZE - M * 2, COLOR_SIZE - M * 2);
  cc.strokeStyle = 'rgba(110,75,12,0.15)';
  cc.lineWidth = 2;
  cc.strokeRect(M + 9, M + 9, COLOR_SIZE - (M + 9) * 2, COLOR_SIZE - (M + 9) * 2);

  // Vignette for depth
  const vig = cc.createRadialGradient(
    COLOR_SIZE / 2, COLOR_SIZE / 2, COLOR_SIZE * 0.3,
    COLOR_SIZE / 2, COLOR_SIZE / 2, COLOR_SIZE * 0.72,
  );
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(20,10,0,0.18)');
  cc.fillStyle = vig;
  cc.fillRect(0, 0, COLOR_SIZE, COLOR_SIZE);

  // ── Bump map 512 × 512 ────────────────────────────────────────────────
  const BUMP_SIZE = 512;
  const bv = document.createElement('canvas');
  bv.width = BUMP_SIZE; bv.height = BUMP_SIZE;
  const bc = bv.getContext('2d')!;
  mirrorDraw(bc, img, cropW, cropH, BUMP_SIZE, BUMP_SIZE / 2);
  const bid = bc.getImageData(0, 0, BUMP_SIZE, BUMP_SIZE);
  const bd = bid.data;
  for (let i = 0; i < bd.length; i += 4) {
    const lum = 0.299 * bd[i] + 0.587 * bd[i + 1] + 0.114 * bd[i + 2];
    const val = Math.round(255 - lum * 0.6); // invert: dark threads raised
    bd[i] = bd[i + 1] = bd[i + 2] = val; bd[i + 3] = 255;
  }
  bc.putImageData(bid, 0, 0);
  const bumpTex = new THREE.CanvasTexture(bv);
  bumpTex.needsUpdate = true;

  // ── Roughness map 512 × 512 ───────────────────────────────────────────
  const rv = document.createElement('canvas');
  rv.width = BUMP_SIZE; rv.height = BUMP_SIZE;
  const rc = rv.getContext('2d')!;
  mirrorDraw(rc, img, cropW, cropH, BUMP_SIZE, BUMP_SIZE / 2);
  const rid = rc.getImageData(0, 0, BUMP_SIZE, BUMP_SIZE);
  const rd = rid.data;
  for (let i = 0; i < rd.length; i += 4) {
    const lum = 0.299 * rd[i] + 0.587 * rd[i + 1] + 0.114 * rd[i + 2];
    const val = Math.round(140 + (lum / 255) * 80); // cream → rough, dark → sheen
    rd[i] = rd[i + 1] = rd[i + 2] = val; rd[i + 3] = 255;
  }
  rc.putImageData(rid, 0, 0);
  const roughTex = new THREE.CanvasTexture(rv);
  roughTex.needsUpdate = true;

  return { colorCanvas: cv, bump: bumpTex, roughness: roughTex };
}

// ── Animated shimmer light ────────────────────────────────────────────────────
function ShimmerLight() {
  const ref = useRef<THREE.PointLight | null>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.position.x = Math.sin(t * 0.36) * 1.8;
    ref.current.position.z = 2.6 + Math.cos(t * 0.27) * 0.7;
    ref.current.intensity = 0.48 + Math.sin(t * 0.5) * 0.11;
  });
  return <pointLight ref={ref} position={[0, 2.5, 3]} intensity={0.48} color="#D4921C" />;
}

// ── Edge strips (rug border thickness) ───────────────────────────────────────
function RugEdge({ meshRef }: { meshRef: React.RefObject<THREE.Mesh | null> }) {
  const topRef    = useRef<THREE.Mesh | null>(null);
  const bottomRef = useRef<THREE.Mesh | null>(null);

  useFrame(() => {
    const src = meshRef.current;
    if (!src) return;
    [topRef.current, bottomRef.current].forEach(m => {
      if (!m) return;
      m.rotation.x = src.rotation.x;
      m.rotation.y = src.rotation.y;
      m.position.y = src.position.y;
    });
  });

  const edgeMat = <meshStandardMaterial color="#D8C4A0" roughness={0.92} metalness={0.03} />;

  return (
    <>
      <mesh ref={topRef} position={[0, RH / 2 + 0.012, 0]} rotation={[0.18, 0, 0]}>
        <boxGeometry args={[RW, 0.024, 0.06]} />{edgeMat}
      </mesh>
      <mesh ref={bottomRef} position={[0, -(RH / 2 + 0.012), 0]} rotation={[0.18, 0, 0]}>
        <boxGeometry args={[RW, 0.024, 0.06]} />{edgeMat}
      </mesh>
    </>
  );
}

// ── Waving cloth mesh with crossfade texture ──────────────────────────────────
function RugMesh({ selectedImage }: { selectedImage?: string | null }) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const WS = isMobile ? 24 : 48;
  const HS = isMobile ? 16 : 34;
  const COLS = WS + 1;

  const meshRef = useRef<THREE.Mesh | null>(null);
  const matRef  = useRef<THREE.MeshStandardMaterial | null>(null);
  const { mouse } = useThree();

  // ── Crossfade state (all in refs — no re-renders needed) ─────────────
  const blendCanvasRef  = useRef<HTMLCanvasElement | null>(null);
  const blendTexRef     = useRef<THREE.CanvasTexture | null>(null);
  const currentTexRef   = useRef<RugTextures | null>(null);
  const nextTexRef      = useRef<RugTextures | null>(null);
  const crossfadeRef    = useRef(0);
  const isCrossfading   = useRef(false);
  const prevSelectedRef = useRef<string | null>(null);
  const loadIdRef       = useRef(0);

  // ── Load initial texture via R3F (suspends until ready) ───────────────
  const rawTex = useLoader(THREE.TextureLoader, '/photos/Featured%20Campaigns/8.jpg');

  // Process initial image once
  const initialTextures = useMemo((): RugTextures | null => {
    const img = rawTex.image as HTMLImageElement;
    if (!img?.naturalWidth) return null;
    return buildRealRugTextures(img);
  }, [rawTex]);

  // ── Set up blend canvas + wire material ──────────────────────────────
  // liveMap drives a React re-render only once to set the initial texture
  const [liveMap, setLiveMap] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    if (!initialTextures || !matRef.current) return;

    // Create the "live" 1024×1024 canvas that will be blended into
    const cv = document.createElement('canvas');
    cv.width = 1024; cv.height = 1024;
    blendCanvasRef.current = cv;

    const ctx = cv.getContext('2d')!;
    ctx.drawImage(initialTextures.colorCanvas, 0, 0);

    const tex = new THREE.CanvasTexture(cv);
    tex.anisotropy = 16;
    tex.needsUpdate = true;
    blendTexRef.current = tex;
    currentTexRef.current = initialTextures;

    // Wire up all material channels imperatively
    matRef.current.map          = tex;
    matRef.current.bumpMap      = initialTextures.bump;
    matRef.current.roughnessMap = initialTextures.roughness;
    matRef.current.needsUpdate  = true;

    // Trigger one re-render so Three.js sees the correct map reference
    setLiveMap(tex);
  }, [initialTextures]);

  // ── React to selectedImage changes → start crossfade ─────────────────
  useEffect(() => {
    if (!selectedImage || selectedImage === prevSelectedRef.current) return;
    if (!currentTexRef.current || !blendCanvasRef.current) return;
    prevSelectedRef.current = selectedImage;

    const loadId = ++loadIdRef.current;
    const loader = new THREE.TextureLoader();
    loader.load(selectedImage, (raw) => {
      if (loadIdRef.current !== loadId) return; // superseded by later click
      const img = raw.image as HTMLImageElement;
      if (!img?.naturalWidth) return;
      nextTexRef.current  = buildRealRugTextures(img);
      crossfadeRef.current = 0;
      isCrossfading.current = true;
    });
  }, [selectedImage]);

  // ── Animation loop ────────────────────────────────────────────────────
  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const t = meshRef.current.userData.__clock as number ?? 0;
    meshRef.current.userData.__clock = t + delta;
    const elapsed = meshRef.current.userData.__clock as number;
    const m = meshRef.current;

    // Smooth mouse tilt
    m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, 0.18 - mouse.y * 0.06, 0.04);
    m.rotation.y = THREE.MathUtils.lerp(m.rotation.y, mouse.x * 0.09, 0.04);

    // Gentle breathe
    m.position.y = Math.sin(elapsed * 0.26) * 0.055;

    // Cloth wave
    const pos = m.geometry.attributes['position'] as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      const ox = (col / WS - 0.5) * RW;
      const oy = (0.5 - row / HS) * RH;
      pos.setZ(
        i,
        Math.sin(ox * 1.7 + elapsed * 0.44) * 0.032 +
        Math.cos(oy * 1.4 + elapsed * 0.33) * 0.022 +
        Math.sin((ox + oy) * 1.0 + elapsed * 0.55) * 0.013 +
        Math.cos((ox - oy) * 0.8 + elapsed * 0.40) * 0.010,
      );
    }
    pos.needsUpdate = true;
    m.geometry.computeVertexNormals();

    // ── Blend canvas crossfade ────────────────────────────────────────
    if (
      isCrossfading.current &&
      blendCanvasRef.current &&
      currentTexRef.current &&
      nextTexRef.current &&
      blendTexRef.current
    ) {
      crossfadeRef.current = Math.min(1, crossfadeRef.current + delta * 1.4);

      const ctx = blendCanvasRef.current.getContext('2d')!;
      ctx.clearRect(0, 0, 1024, 1024);
      ctx.globalAlpha = 1;
      ctx.drawImage(currentTexRef.current.colorCanvas, 0, 0, 1024, 1024);
      ctx.globalAlpha = crossfadeRef.current;
      ctx.drawImage(nextTexRef.current.colorCanvas, 0, 0, 1024, 1024);
      ctx.globalAlpha = 1;
      blendTexRef.current.needsUpdate = true;

      if (crossfadeRef.current >= 1) {
        // Swap complete — update bump/roughness imperatively
        currentTexRef.current = nextTexRef.current;
        nextTexRef.current    = null;
        crossfadeRef.current  = 0;
        isCrossfading.current = false;
        if (matRef.current) {
          matRef.current.bumpMap      = currentTexRef.current.bump;
          matRef.current.roughnessMap = currentTexRef.current.roughness;
          matRef.current.needsUpdate  = true;
        }
      }
    }
  });

  // liveMap reference used only to keep THREE in sync after first setup
  void liveMap;

  return (
    <>
      <mesh ref={meshRef} rotation={[0.18, 0, 0]} castShadow receiveShadow>
        <planeGeometry args={[RW, RH, WS, HS]} />
        {/* map/bumpMap/roughnessMap are wired imperatively via matRef */}
        <meshStandardMaterial
          ref={matRef}
          bumpScale={0.025}
          roughness={0.88}
          metalness={0.06}
          side={THREE.DoubleSide}
        />
      </mesh>
      <RugEdge meshRef={meshRef} />
    </>
  );
}

// ── Warm loading placeholder ──────────────────────────────────────────────────
function LoadingPlane() {
  const ref = useRef<THREE.Mesh | null>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.3) * 0.04;
  });
  return (
    <mesh ref={ref} rotation={[0.18, 0, 0]}>
      <planeGeometry args={[RW, RH, 2, 2]} />
      <meshStandardMaterial color="#E2CEB0" roughness={0.9} />
    </mesh>
  );
}

// ── Public export ─────────────────────────────────────────────────────────────
export function HeroRug3D({
  className = '',
  selectedImage,
}: {
  className?: string;
  selectedImage?: string | null;
}) {
  return (
    <div className={className} style={{ width: '100%', height: '100%' }}>
      <Canvas
        camera={{ position: [0, 0.5, 4], fov: 42 }}
        shadows
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <ambientLight intensity={1.3} color="#FFF4E0" />
        <directionalLight
          position={[4, 6, 5]}
          intensity={1.7}
          color="#FFFAE8"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-near={0.5}
          shadow-camera-far={20}
        />
        <directionalLight position={[-3, 2, -1]} intensity={0.5} color="#EAD6B8" />
        <directionalLight position={[0, -2, 3]} intensity={0.2} color="#E8CFA0" />
        <ShimmerLight />

        <Suspense fallback={<LoadingPlane />}>
          <RugMesh selectedImage={selectedImage} />
        </Suspense>

        <ContactShadows
          position={[0, -1.42, 0]}
          opacity={0.32}
          scale={7}
          blur={2.8}
          far={3}
          color="#2A1A08"
        />
      </Canvas>
    </div>
  );
}
