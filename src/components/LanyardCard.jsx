// src/components/LanyardCard.jsx
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, extend, useFrame } from '@react-three/fiber';
import { useTexture, Environment, Lightformer, RoundedBox } from '@react-three/drei';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';

extend({ MeshLineGeometry, MeshLineMaterial });

// =========================================================================
// [PANEL PENGATURAN] -> Kalau mau revisi cepat, cukup ubah angka di sini!
// =========================================================================
const PENGATURAN = {
  // 1. Posisi & Ukuran
  posisiXDesktop: 2.3,       // Geser kanan-kiri di laptop (makin besar = makin ke kanan)
  posisiTinggiGantung: 3.4,  // Titik awal tali di atas layar (makin besar = kartu makin naik)
  panjangSegmenTali: 0.7,    // Panjang tali (makin kecil = kartu naik, makin besar = kartu turun)
  skalaKartu: 1.0,           // Ukuran keseluruhan kartu (contoh: 1.1 untuk lebih besar)

  // 2. Tali Lanyard
  tulisanTali: 'SULTHAN FARREL', // Teks yang tercetak di tali lanyard
  warnaTali: '#111318',          // Warna dasar kain tali
  warnaTeksTali: '#f8fafc',      // Warna tulisan di tali
  lebarTali: 1.05,               // Lebar pita tali (makin besar = makin lebar)

  // 3. Frame / Casing ID Card
  warnaFrame: '#161922',         // Warna casing utama kartu
  warnaLisPinggir: '#2c3345',    // Warna garis pinggir tipis di sekeliling frame

  // 4. Gaya Gerak / Fisika
  gravitasi: -28,                // Berat tarikan ke bawah (negatif = ke bawah)
  kecepatanPutarKlik: 8,         // Seberapa cepat kartu berbalik saat diklik
};

// =========================================================================
// [BAGIAN 1] TEKSTUR TALI LANYARD (Bikin gambar tulisan di tali otomatis)
// =========================================================================
function buatTeksturTali(label, warnaDasar, warnaTeks) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  // Warna latar pita kain lanyard
  ctx.fillStyle = warnaDasar;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Garis tepi halus di pinggir kiri-kanan kain tali
  ctx.fillStyle = '#272c3a';
  ctx.fillRect(0, 0, canvas.width, 10);
  ctx.fillRect(0, canvas.height - 10, canvas.width, 10);

  // Tulisan berulang di sepanjang tali
  ctx.fillStyle = warnaTeks;
  ctx.font = '700 54px system-ui, -apple-system, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';

  const teks = `◆   ${label}   `;
  ctx.fillText(teks, canvas.width * 0.25, canvas.height / 2 + 2);
  ctx.fillText(teks, canvas.width * 0.75, canvas.height / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

// =========================================================================
// [BAGIAN 2] FISIKA, GAYA BERGERAK, & STRUKTUR KARTU
// =========================================================================
function Band({ isDesktop, maxSpeed = 50, minSpeed = 10 }) {
  // Referensi titik-titik fisik tali (fixed = paku atas, j1-j3 = sendi tali, card = kartu)
  const band = useRef();
  const fixed = useRef();
  const j1 = useRef();
  const j2 = useRef();
  const j3 = useRef();
  const card = useRef();
  const flipGroup = useRef();

  // Variabel pembantu hitung arah tarikan kursor
  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);

  // Status interaksi: klik untuk balik kartu, drag untuk seret, hover untuk ganti kursor
  const pointerDownPos = useRef({ x: 0, y: 0 });
  const [flipped, setFlipped] = useState(false);
  const [dragged, drag] = useState(false);
  const [hovered, hover] = useState(false);

  const anchorX = isDesktop ? PENGATURAN.posisiXDesktop : 0;

  // Kurva lengkungan tali
  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
      ])
  );

  // Memuat gambar desain depan & belakang dari folder public/assets/
  const [frontTexture, backTexture] = useTexture([
    '/assets/idcard-front.png',
    '/assets/idcard-back.png',
  ]);
  frontTexture.colorSpace = THREE.SRGBColorSpace;
  frontTexture.anisotropy = 8;
  backTexture.colorSpace = THREE.SRGBColorSpace;
  backTexture.anisotropy = 8;

  // Memuat tekstur tali dari Bagian 1
  const strapTexture = useMemo(
    () =>
      buatTeksturTali(
        PENGATURAN.tulisanTali,
        PENGATURAN.warnaTali,
        PENGATURAN.warnaTeksTali
      ),
    []
  );
  useEffect(() => () => strapTexture.dispose(), [strapTexture]);

  // Sambungan sendi tali dari paku atas sampai pengait kartu
  const L = PENGATURAN.panjangSegmenTali;
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], L]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], L]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], L]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.52 * PENGATURAN.skalaKartu, 0]]);

  // Ganti bentuk kursor mouse saat diarahkan ke kartu (tangan terbuka / menggenggam)
  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
  }, [hovered, dragged]);

  // Loop animasi yang berjalan setiap frame (60x per detik)
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    // Gerakan saat kartu ditarik pakai mouse / jari
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      const distance = -state.camera.position.z / dir.z;
      vec.copy(state.camera.position).add(dir.multiplyScalar(distance));

      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current?.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: 0,
      });
    }

    // Update bentuk lengkungan tali mengikuti gerak kartu
    if (fixed.current && j1.current && j2.current && j3.current && card.current) {
      [j1, j2].forEach((ref) => {
        if (!ref.current.lerped) {
          ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
        }
        const clampedDistance = Math.max(
          0.1,
          Math.min(1, ref.current.lerped.distanceTo(ref.current.translation()))
        );
        ref.current.lerped.lerp(
          ref.current.translation(),
          dt * (minSpeed + clampedDistance * (maxSpeed - minSpeed))
        );
      });

      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.lerped);
      curve.points[2].copy(j1.current.lerped);
      curve.points[3].copy(fixed.current.translation());
      band.current.geometry.setPoints(curve.getPoints(32));

      // Menjaga ayunan kartu tidak berputar liar
      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation());
      card.current.setAngvel({
        x: ang.x,
        y: ang.y - rot.y * 0.25,
        z: ang.z,
      });
    }

    // Animasi halus membalik kartu 180 derajat saat diklik
    if (flipGroup.current) {
      const targetY = flipped ? Math.PI : 0;
      flipGroup.current.rotation.y = THREE.MathUtils.damp(
        flipGroup.current.rotation.y,
        targetY,
        PENGATURAN.kecepatanPutarKlik,
        dt
      );
    }
  });

  curve.curveType = 'chordal';
  const s = PENGATURAN.skalaKartu;

  return (
    <>
      <group position={[anchorX, PENGATURAN.posisiTinggiGantung, 0]}>
        {/* Titik gantung paling atas (diam) & 3 sendi tali dengan massa seimbang agar tidak melar */}
        <RigidBody ref={fixed} type="fixed" canSleep angularDamping={2} linearDamping={2} />
        <RigidBody position={[0.1, -L, 0]} ref={j1} canSleep angularDamping={2} linearDamping={2}>
          <BallCollider args={[0.1]} mass={1} />
        </RigidBody>
        <RigidBody position={[0.2, -L * 2, 0]} ref={j2} canSleep angularDamping={2} linearDamping={2}>
          <BallCollider args={[0.1]} mass={1} />
        </RigidBody>
        <RigidBody position={[0.3, -L * 3, 0]} ref={j3} canSleep angularDamping={2} linearDamping={2}>
          <BallCollider args={[0.1]} mass={1} />
        </RigidBody>

        {/* Badan fisik kartu ID */}
        <RigidBody
          position={[0.35, -L * 3 - 1.52 * s, 0]}
          ref={card}
          canSleep
          angularDamping={2}
          linearDamping={2}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[0.94 * s, 1.33 * s, 0.04]} mass={1.5} />

          {/* =============================================================== */}
          {/* [BAGIAN 3] PENGAIT / KLIP LOGAM ATAS                            */}
          {/* =============================================================== */}
          <group scale={s} position={[0, 1.52 * s, 0]}>
            {/* Penjepit logam tempat tali masuk */}
            <RoundedBox args={[0.42, 0.22, 0.1]} radius={0.025} smoothness={4}>
              <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.22} />
            </RoundedBox>
            {/* Poros putar kecil */}
            <mesh position={[0, -0.14, 0]}>
              <cylinderGeometry args={[0.055, 0.055, 0.08, 16]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>

          {/* =============================================================== */}
          {/* [BAGIAN 4] FRAME & FOTO ID CARD (Bisa ditarik & diklik putar)   */}
          {/* =============================================================== */}
          <group
            ref={flipGroup}
            scale={s}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerDown={(e) => {
              e.stopPropagation();
              pointerDownPos.current = { x: e.clientX, y: e.clientY };
              e.target.setPointerCapture?.(e.pointerId);
              const cardPos = card.current.translation();
              drag(new THREE.Vector3(e.point.x - cardPos.x, e.point.y - cardPos.y, 0));
            }}
            onPointerUp={(e) => {
              e.stopPropagation();
              e.target.releasePointerCapture?.(e.pointerId);
              const movedDist = Math.hypot(
                e.clientX - pointerDownPos.current.x,
                e.clientY - pointerDownPos.current.y
              );
              drag(false);

              // Kalau cuma diklik singkat (tidak digeser jauh), putar kartu
              if (movedDist < 6) {
                setFlipped((prev) => !prev);
              }
            }}
          >
            {/* Pengait melengkung (hook) yang masuk ke lubang atas kartu */}
            <group position={[0, 1.25, 0]}>
              <mesh position={[0, 0.05, 0]} rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[0.11, 0.026, 12, 24, Math.PI * 1.45]} />
                <meshStandardMaterial color="#e2e8f0" metalness={0.92} roughness={0.18} />
              </mesh>
              <mesh position={[0, -0.05, 0]}>
                <torusGeometry args={[0.07, 0.022, 12, 24]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
              </mesh>
            </group>

            {/* Casing / Frame utama ID card */}
            <RoundedBox args={[1.88, 2.66, 0.07]} radius={0.11} smoothness={6}>
              <meshPhysicalMaterial
                color={PENGATURAN.warnaFrame}
                roughness={0.42}
                metalness={0.2}
                clearcoat={0.35}
                clearcoatRoughness={0.3}
              />
            </RoundedBox>

            {/* Lis pinggiran tipis di sekeliling frame */}
            <RoundedBox args={[1.9, 2.68, 0.045]} radius={0.115} smoothness={5}>
              <meshStandardMaterial color={PENGATURAN.warnaLisPinggir} metalness={0.5} roughness={0.35} />
            </RoundedBox>

            {/* Lubang slot lanyard di bagian atas frame */}
            <RoundedBox args={[0.42, 0.085, 0.085]} radius={0.03} smoothness={4} position={[0, 1.18, 0]}>
              <meshStandardMaterial color="#05070c" roughness={0.8} metalness={0.1} />
            </RoundedBox>

            {/* Foto Desain Sisi Depan */}
            <mesh position={[0, -0.04, 0.038]}>
              <planeGeometry args={[1.7, 2.38]} />
              <meshPhysicalMaterial
                map={frontTexture}
                roughness={0.38}
                metalness={0.05}
                clearcoat={0.55}
                clearcoatRoughness={0.2}
              />
            </mesh>

            {/* Foto Desain Sisi Belakang */}
            <mesh position={[0, -0.04, -0.038]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[1.7, 2.38]} />
              <meshPhysicalMaterial
                map={backTexture}
                roughness={0.38}
                metalness={0.05}
                clearcoat={0.55}
                clearcoatRoughness={0.2}
              />
            </mesh>
          </group>
        </RigidBody>
      </group>

      {/* ================================================================= */}
      {/* [BAGIAN 5] BENTUK TALI LANYARD (Pita lebar yang melengkung)       */}
      {/* ================================================================= */}
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={true}
          resolution={[1000, 1000]}
          useMap={1}
          map={strapTexture}
          repeat={[-2.5, 1]}
          lineWidth={PENGATURAN.lebarTali}
        />
      </mesh>
    </>
  );
}

// =========================================================================
// [BAGIAN 6] KAMERA, PENCAHAYAAN, & RESPONSIF LAPTOP/HP
// =========================================================================
export default function LanyardCard({ eventSource }) {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div
      className={
        isDesktop
          ? 'absolute inset-0 z-20 pointer-events-none select-none'
          : 'relative w-full h-[500px] z-20 touch-none select-none'
      }
    >
      <Canvas
        eventSource={isDesktop ? eventSource : undefined}
        eventPrefix="client"
        camera={{ position: [0, 0, isDesktop ? 14 : 15], fov: 24 }}
        dpr={[1, 1.5]}
        style={{ pointerEvents: isDesktop ? 'none' : 'auto' }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        {/* Cahaya utama & pantulan kilau */}
        <ambientLight intensity={1.8} />
        <directionalLight position={[3, 4, 6]} intensity={1.1} color="#ffffff" />

        <Physics interpolate gravity={[0, PENGATURAN.gravitasi, 0]} timeStep={1 / 60}>
          <Band isDesktop={isDesktop} />
        </Physics>

        <Environment blur={0.75}>
          <Lightformer
            intensity={2}
            color="white"
            position={[0, -1, 5]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={2.5}
            color="white"
            position={[-2, 2, 4]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3}
            color="#fb923c"
            position={[4, 1, 3]}
            rotation={[0, Math.PI / 2, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
        </Environment>
      </Canvas>
    </div>
  );
}