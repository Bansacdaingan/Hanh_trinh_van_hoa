import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { ETHNIC_GROUPS, ETHNIC_GROUP_MAP } from '../data/ethnicGroups';
import type { EthnicGroupId } from '../types/cultural';
import { audioEngine } from '../utils/audioEngine';

type DanceGameScreen = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

interface CostumePalette {
  id: EthnicGroupId;
  name: string;
  costumeLabel: string;
  motifDetail: string;
  tunic: string;
  skirt: string;
  trim: string;
  accent: string;
  headwear: 'headband' | 'feather' | 'beads' | 'turban' | 'ribbon';
  skin: string;
}

const COSTUME_PALETTES: Record<EthnicGroupId, CostumePalette> = {
  'xo-dang': {
    id: 'xo-dang',
    name: 'Xơ Đăng',
    costumeLabel: 'Áo xanh đậm sọc đa sắc, sóng sin hoa nhỏ',
    motifDetail: 'Xanh đậm · Đỏ · Xanh lá · Xanh nước biển',
    tunic: '#0D2440',
    skirt: '#133459',
    trim: '#C82828',
    accent: '#2585D0',
    headwear: 'headband',
    skin: '#D6A47E'
  },
  'ba-na': {
    id: 'ba-na',
    name: 'Ba Na',
    costumeLabel: 'Áo chàm dệt mặt trời 8 cánh',
    motifDetail: 'Lông chim pơ-lang · Khăn thổ cẩm đỏ vàng',
    tunic: '#1E293B',
    skirt: '#1E3A2F',
    trim: '#B45309',
    accent: '#FDE68A',
    headwear: 'feather',
    skin: '#D29B74'
  },
  'gie-trieng': {
    id: 'gie-trieng',
    name: 'Giẻ Triêng',
    costumeLabel: 'Váy sọc đa sắc & xà cạp truyền thống',
    motifDetail: 'Chuỗi hạt cườm cổ · Sọc đỏ trắng',
    tunic: '#3F2E21',
    skirt: '#5C3A21',
    trim: '#D97706',
    accent: '#F5EFE6',
    headwear: 'beads',
    skin: '#D8A884'
  },
  brau: {
    id: 'brau',
    name: 'Brâu',
    costumeLabel: 'Sắc phục nền đen phối đỏ viền sóng nước',
    motifDetail: 'Nền đen tuyền · Dải đỏ thẫm · Khuyên tai ngà',
    tunic: '#141210',
    skirt: '#1C1917',
    trim: '#B91C1C',
    accent: '#EF4444',
    headwear: 'beads',
    skin: '#CE9872'
  },
  'ro-mam': {
    id: 'ro-mam',
    name: 'Rơ Măm',
    costumeLabel: 'Vải bông màu trắng mộc Làng Le viền đen đỏ',
    motifDetail: 'Bông trắng tự nhiên · Đường chỉ đen đỏ',
    tunic: '#F7F3EA',
    skirt: '#EFEAE0',
    trim: '#B91C1C',
    accent: '#1C1917',
    headwear: 'ribbon',
    skin: '#D6A37D'
  },
  hre: {
    id: 'hre',
    name: 'Hrê',
    costumeLabel: 'Thổ cẩm Làng Teng 3 màu (nền đen chủ đạo, viền đỏ – trắng)',
    motifDetail: 'Bộ Ca tuư iu ’nhoh · Hoa văn mắt chim & chân rết',
    tunic: '#141210',
    skirt: '#181513',
    trim: '#B91C1C',
    accent: '#FBF9F5',
    headwear: 'turban',
    skin: '#D9AA86'
  },
  'gia-rai': {
    id: 'gia-rai',
    name: 'Jrai (Gia Rai)',
    costumeLabel: 'Áo dài tay 5 sắc màu (đen, đỏ, vàng, xanh, trắng) & khố đỏ đen',
    motifDetail: 'Họa tiết bậc thang kỷ hà · Khố nam dài hơn 6m',
    tunic: '#1C1917',
    skirt: '#181513',
    trim: '#DC2626',
    accent: '#F59E0B',
    headwear: 'feather',
    skin: '#CE9670'
  }
};

interface CampfireDanceGameProps {
  open: boolean;
  defaultEthnicId: EthnicGroupId;
  bestScore: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onRecordDanceScore: (score: number) => void;
  onClose: () => void;
}

interface PulseRing {
  id: number;
  radius: number;
  hit: boolean;
  missed: boolean;
}

interface SparkOrb {
  id: number;
  angle: number;
  collected: boolean;
  life: number;
}

interface FloatingNote {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  alpha: number;
  vy: number;
}

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

const ROUND_DURATION_SECONDS = 45;

function drawDancerSprite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  palette: CostumePalette,
  stepPhase: number,
  flourishTimer: number,
  isPlayer: boolean,
  scale: number = 1
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const bob = Math.sin(stepPhase * 2) * 2.2;
  const armLift = flourishTimer > 0 ? Math.min(1, flourishTimer * 3) * 11 : Math.sin(stepPhase) * 3.5;

  // Player ground halo so user immediately tracks themselves without clutter
  if (isPlayer) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 18, 22, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.25)';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#F59E0B';
    ctx.stroke();
    ctx.restore();
  } else {
    ctx.beginPath();
    ctx.ellipse(0, 18, 15, 6, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.fill();
  }

  ctx.translate(0, bob);

  // Legs alternating in Xoang step
  const leftFootY = 14 + Math.max(0, Math.sin(stepPhase)) * 3;
  const rightFootY = 14 + Math.max(0, -Math.sin(stepPhase)) * 3;
  ctx.strokeStyle = palette.skin;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-5, 6);
  ctx.lineTo(-6, leftFootY);
  ctx.moveTo(5, 6);
  ctx.lineTo(6, rightFootY);
  ctx.stroke();

  // Skirt / Traditional lower garment
  ctx.fillStyle = palette.skirt;
  ctx.beginPath();
  ctx.moveTo(-8, -2);
  ctx.lineTo(8, -2);
  ctx.lineTo(12, 13);
  ctx.lineTo(-12, 13);
  ctx.closePath();
  ctx.fill();

  // Brocade horizontal trim band on skirt
  ctx.fillStyle = palette.trim;
  ctx.fillRect(-10.5, 7.5, 21, 3.2);
  ctx.fillStyle = palette.accent;
  ctx.fillRect(-9.5, 9, 19, 1.1);

  // Arms raised in traditional Xoang dance pose
  ctx.strokeStyle = palette.skin;
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.moveTo(-7, -10);
  ctx.quadraticCurveTo(-15, -12 - armLift * 0.4, -17, -4 - armLift);
  ctx.moveTo(7, -10);
  ctx.quadraticCurveTo(15, -12 - armLift * 0.4, 17, -4 - armLift);
  ctx.stroke();

  // Upper tunic with ethnic weave border
  ctx.fillStyle = palette.tunic;
  ctx.beginPath();
  ctx.roundRect(-8.5, -13, 17, 13, 3);
  ctx.fill();

  // Central brocade chest sash
  ctx.fillStyle = palette.trim;
  ctx.fillRect(-2.2, -13, 4.4, 12.5);
  ctx.fillStyle = palette.accent;
  ctx.fillRect(-0.8, -11, 1.6, 8);

  // Head
  ctx.fillStyle = palette.skin;
  ctx.beginPath();
  ctx.arc(0, -20, 6.8, 0, Math.PI * 2);
  ctx.fill();

  // Hair bun
  ctx.fillStyle = '#1C1917';
  ctx.beginPath();
  ctx.arc(0, -22.5, 6.8, Math.PI, Math.PI * 2);
  ctx.fill();

  // Ethnic headwear detail
  if (palette.headwear === 'feather') {
    ctx.fillStyle = palette.trim;
    ctx.fillRect(-6.8, -23.5, 13.6, 2.5);
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(2, -25);
    ctx.quadraticCurveTo(6, -33, 9, -34);
    ctx.stroke();
  } else if (palette.headwear === 'turban') {
    ctx.fillStyle = palette.trim;
    ctx.beginPath();
    ctx.ellipse(0, -24.5, 8.2, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  } else if (palette.headwear === 'beads') {
    ctx.fillStyle = palette.accent;
    ctx.fillRect(-6.5, -23, 13, 2);
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(-3, -13, 1.6, 0, Math.PI * 2);
    ctx.arc(0, -12.3, 1.6, 0, Math.PI * 2);
    ctx.arc(3, -13, 1.6, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Headband / ribbon
    ctx.fillStyle = palette.trim;
    ctx.fillRect(-6.8, -23.5, 13.6, 2.4);
    ctx.fillStyle = palette.accent;
    ctx.fillRect(-4, -23, 8, 1);
  }

  // Player nameplate
  if (isPlayer) {
    ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FEF3C7';
    ctx.fillText('BẠN', 0, -34);
  }

  ctx.restore();
}

const CostumeMiniPreview: React.FC<{ palette: CostumePalette; selected: boolean }> = ({
  palette,
  selected
}) => {
  return (
    <svg
      width="44"
      height="54"
      viewBox="-24 -38 48 60"
      className="shrink-0"
      aria-hidden="true"
    >
      <ellipse
        cx="0"
        cy="17"
        rx="16"
        ry="5.5"
        fill={selected ? 'rgba(245, 158, 11, 0.25)' : 'rgba(0,0,0,0.25)'}
      />
      <line x1="-4.5" y1="6" x2="-5" y2="15" stroke={palette.skin} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="4.5" y1="6" x2="5" y2="15" stroke={palette.skin} strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="-8,-2 8,-2 11.5,12 -11.5,12" fill={palette.skirt} />
      <rect x="-10" y="7" width="20" height="3" fill={palette.trim} />
      <rect x="-9" y="8.2" width="18" height="1" fill={palette.accent} />
      <path d="M -7 -10 Q -15 -11 -16 -5" stroke={palette.skin} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d="M 7 -10 Q 15 -11 16 -5" stroke={palette.skin} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <rect x="-8" y="-13" width="16" height="12" rx="2.5" fill={palette.tunic} />
      <rect x="-2" y="-13" width="4" height="11.5" fill={palette.trim} />
      <circle cx="0" cy="-20" r="6.4" fill={palette.skin} />
      <path d="M -6.4 -21 A 6.4 6.4 0 0 1 6.4 -21 Z" fill="#1C1917" />
      <rect x="-6.5" y="-23" width="13" height="2.3" fill={palette.trim} />
      {palette.headwear === 'feather' && (
        <path d="M 2 -24 Q 6 -31 9 -32" stroke={palette.accent} strokeWidth="1.6" fill="none" />
      )}
    </svg>
  );
};

export const CampfireDanceGame: React.FC<CampfireDanceGameProps> = ({
  open,
  defaultEthnicId,
  bestScore,
  isMuted,
  onToggleMute,
  onRecordDanceScore,
  onClose
}) => {
  const [screen, setScreen] = useState<DanceGameScreen>('TITLE_MENU');
  const [chosenEthnicId, setChosenEthnicId] = useState<EthnicGroupId>(defaultEthnicId);
  const [hudScore, setHudScore] = useState(0);
  const [hudCombo, setHudCombo] = useState(0);
  const [hudMaxCombo, setHudMaxCombo] = useState(0);
  const [hudPerfects, setHudPerfects] = useState(0);
  const [hudFireLevel, setHudFireLevel] = useState(45);
  const [hudTimeLeft, setHudTimeLeft] = useState(ROUND_DURATION_SECONDS);
  const [isNewBest, setIsNewBest] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keysRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const chosenEthnicRef = useRef<EthnicGroupId>(chosenEthnicId);
  chosenEthnicRef.current = chosenEthnicId;

  // Mutable simulation state inside ref for 60fps Canvas loop
  const simRef = useRef({
    running: false,
    score: 0,
    combo: 0,
    maxCombo: 0,
    perfects: 0,
    fireLevel: 45,
    timeLeft: ROUND_DURATION_SECONDS,
    playerAngle: Math.PI / 2,
    flourishTimer: 0,
    stepPhase: 0,
    beatAccumulator: 0,
    beatCount: 0,
    sparkSpawnAcc: 0,
    rings: [] as PulseRing[],
    sparks: [] as SparkOrb[],
    notes: [] as FloatingNote[],
    embers: [] as EmberParticle[],
    nextId: 1
  });

  useEffect(() => {
    if (open) {
      setChosenEthnicId(defaultEthnicId);
      setScreen('TITLE_MENU');
      setIsNewBest(false);
    }
  }, [open, defaultEthnicId]);

  const spawnFloatingNote = useCallback((x: number, y: number, text: string, color: string) => {
    const sim = simRef.current;
    sim.notes.push({
      id: sim.nextId++,
      x,
      y,
      text,
      color,
      alpha: 1,
      vy: -38
    });
    if (sim.notes.length > 16) {
      sim.notes.splice(0, sim.notes.length - 16);
    }
  }, []);

  const triggerXoangBeatAction = useCallback(() => {
    const sim = simRef.current;
    if (!sim.running) return;
    sim.flourishTimer = 0.36;

    const canvas = canvasRef.current;
    const width = canvas ? canvas.clientWidth : 720;
    const height = canvas ? canvas.clientHeight : 480;
    const cx = width / 2;
    const cy = height / 2 + 12;
    const orbitRadius = Math.min(width, height) * 0.31;
    const px = cx + Math.cos(sim.playerAngle) * orbitRadius;
    const py = cy + Math.sin(sim.playerAngle) * orbitRadius * 0.72;

    // Find closest active ring near target orbitRadius
    let bestRing: PulseRing | null = null;
    let bestDist = Infinity;
    for (const r of sim.rings) {
      if (r.hit || r.missed) continue;
      const dist = Math.abs(r.radius - orbitRadius);
      if (dist < bestDist) {
        bestDist = dist;
        bestRing = r;
      }
    }

    const perfectThreshold = Math.max(22, orbitRadius * 0.14);
    const goodThreshold = Math.max(44, orbitRadius * 0.27);

    if (bestRing && bestDist <= goodThreshold) {
      bestRing.hit = true;
      const isPerfect = bestDist <= perfectThreshold;
      sim.combo += 1;
      sim.maxCombo = Math.max(sim.maxCombo, sim.combo);
      if (isPerfect) sim.perfects += 1;

      const mult = Math.min(4, 1 + Math.floor(sim.combo / 4));
      const pts = (isPerfect ? 120 : 75) * mult;
      sim.score += pts;
      sim.fireLevel = Math.min(100, sim.fireLevel + (isPerfect ? 7 : 4));

      audioEngine.playDanceHit(isPerfect);
      spawnFloatingNote(
        px,
        py - 34,
        isPerfect ? `Nhịp Hoàn Hảo! +${pts}` : `Đúng Nhịp! +${pts}`,
        isPerfect ? '#FDE68A' : '#86EFAC'
      );

      // Burst embers around the fire (capped to prevent runaway arrays)
      const burstCount = isPerfect ? 10 : 5;
      for (let i = 0; i < burstCount && sim.embers.length < 90; i++) {
        sim.embers.push({
          x: cx + (Math.random() - 0.5) * 32,
          y: cy - 12,
          vx: (Math.random() - 0.5) * 90,
          vy: -60 - Math.random() * 95,
          size: 2 + Math.random() * 2.5,
          alpha: 1,
          color: isPerfect ? '#FDE68A' : '#F97316'
        });
      }
    } else {
      // Off-beat dance flourish still gives small step energy without breaking flow too harshly
      sim.combo = 0;
      sim.score += 10;
      spawnFloatingNote(px, py - 30, 'Xoang bước +10', '#D6CEBE');
    }

    setHudScore(sim.score);
    setHudCombo(sim.combo);
    setHudMaxCombo(sim.maxCombo);
    setHudPerfects(sim.perfects);
    setHudFireLevel(Math.round(sim.fireLevel));
  }, [spawnFloatingNote]);

  const startRound = useCallback(() => {
    const sim = simRef.current;
    sim.running = true;
    sim.score = 0;
    sim.combo = 0;
    sim.maxCombo = 0;
    sim.perfects = 0;
    sim.fireLevel = 50;
    sim.timeLeft = ROUND_DURATION_SECONDS;
    sim.playerAngle = Math.PI / 2;
    sim.flourishTimer = 0;
    sim.stepPhase = 0;
    sim.beatAccumulator = 0.55;
    sim.beatCount = 0;
    sim.sparkSpawnAcc = 0;
    sim.rings = [];
    sim.sparks = [
      { id: sim.nextId++, angle: 0.3, collected: false, life: 12 },
      { id: sim.nextId++, angle: -1.4, collected: false, life: 12 }
    ];
    sim.notes = [];
    sim.embers = [];

    setHudScore(0);
    setHudCombo(0);
    setHudMaxCombo(0);
    setHudPerfects(0);
    setHudFireLevel(50);
    setHudTimeLeft(ROUND_DURATION_SECONDS);
    setIsNewBest(false);
    setScreen('PLAYING');
    audioEngine.playXoangBeat(true);
  }, []);

  // Ensure simulation stops when modal closes by any control
  useEffect(() => {
    if (!open) {
      simRef.current.running = false;
      keysRef.current = { left: false, right: false };
    }
  }, [open]);

  // Keyboard bindings for 2D campfire controls
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        simRef.current.running = false;
        onClose();
        return;
      }

      if (screen !== 'PLAYING') return;

      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        keysRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        keysRef.current.right = true;
      } else if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
        e.preventDefault();
        if (!e.repeat) {
          triggerXoangBeatAction();
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        keysRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        keysRef.current.right = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [open, screen, onClose, triggerXoangBeatAction]);

  // Main 60fps Canvas Loop
  useEffect(() => {
    if (!open || screen !== 'PLAYING') return;

    const canvasEl = canvasRef.current;
    if (!canvasEl) return;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTs = performance.now();
    let hudSyncAcc = 0;
    let isHidden = document.visibilityState === 'hidden';

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cachedBgGrad: CanvasGradient | null = null;

    const syncCanvasSize = () => {
      const rect = canvasEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);
      if (canvasEl.width !== targetW || canvasEl.height !== targetH) {
        canvasEl.width = targetW;
        canvasEl.height = targetH;
      }
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, '#0F0D0C');
      grad.addColorStop(0.45, '#1B1512');
      grad.addColorStop(1, '#261C16');
      cachedBgGrad = grad;
    };

    syncCanvasSize();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncCanvasSize) : null;
    if (resizeObserver) {
      resizeObserver.observe(canvasEl);
    } else {
      window.addEventListener('resize', syncCanvasSize, { passive: true });
    }

    const fellowIds = ETHNIC_GROUPS.map((g) => g.id).filter(
      (id) => id !== chosenEthnicRef.current
    );

    const frame = (now: number) => {
      animId = 0;
      if (isHidden) return;
      const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;

      const sim = simRef.current;
      if (!sim.running) return;
      if (width <= 0 || height <= 0) {
        syncCanvasSize();
        animId = requestAnimationFrame(frame);
        return;
      }

      const cx = width / 2;
      const cy = height / 2 + 12;
      const orbitRadius = Math.min(width, height) * 0.31;

      // Update countdown & simulation
      sim.timeLeft = Math.max(0, sim.timeLeft - dt);
      sim.stepPhase += dt * 5.6;
      if (sim.flourishTimer > 0) {
        sim.flourishTimer = Math.max(0, sim.flourishTimer - dt);
      }
      sim.fireLevel = Math.max(20, sim.fireLevel - dt * 2.2);

      // Gentle counter-clockwise Xoang drift + player manual movement
      let angVel = -0.32;
      if (keysRef.current.left) angVel += 2.35;
      if (keysRef.current.right) angVel -= 2.35;
      sim.playerAngle += angVel * dt;

      // Spawn rhythm pulse rings from bonfire
      sim.beatAccumulator += dt;
      if (sim.beatAccumulator >= 0.85) {
        sim.beatAccumulator -= 0.85;
        sim.beatCount += 1;
        sim.rings.push({
          id: sim.nextId++,
          radius: 28,
          hit: false,
          missed: false
        });
        audioEngine.playXoangBeat(sim.beatCount % 4 === 1);
      }

      // Spawn golden brocade sparks around circle
      sim.sparkSpawnAcc += dt;
      if (sim.sparkSpawnAcc >= 2.1 && sim.sparks.length < 4) {
        sim.sparkSpawnAcc = 0;
        sim.sparks.push({
          id: sim.nextId++,
          angle: sim.playerAngle + (Math.random() > 0.5 ? 1 : -1) * (0.9 + Math.random() * 1.4),
          collected: false,
          life: 10
        });
      }

      // Update expanding rings
      const ringSpeed = orbitRadius * 0.55;
      for (const r of sim.rings) {
        r.radius += ringSpeed * dt;
        if (!r.hit && !r.missed && r.radius > orbitRadius + Math.max(46, orbitRadius * 0.28)) {
          r.missed = true;
          sim.combo = 0;
        }
      }
      sim.rings = sim.rings.filter((r) => r.radius < orbitRadius + 95);

      // Update sparks & check collision with player dancer
      for (const s of sim.sparks) {
        s.life -= dt;
        if (!s.collected) {
          const diff = Math.atan2(
            Math.sin(s.angle - sim.playerAngle),
            Math.cos(s.angle - sim.playerAngle)
          );
          if (Math.abs(diff) < 0.22) {
            s.collected = true;
            sim.score += 80;
            sim.fireLevel = Math.min(100, sim.fireLevel + 5);
            audioEngine.playDanceHit(false);
            const sx = cx + Math.cos(s.angle) * orbitRadius;
            const sy = cy + Math.sin(s.angle) * orbitRadius * 0.72;
            spawnFloatingNote(sx, sy - 22, 'Đốm Lửa +80', '#F59E0B');
          }
        }
      }
      sim.sparks = sim.sparks.filter((s) => !s.collected && s.life > 0);

      // Update ambient bonfire embers (hard-capped at 90)
      if (sim.embers.length < 90 && Math.random() < 0.35 + sim.fireLevel * 0.004) {
        sim.embers.push({
          x: cx + (Math.random() - 0.5) * 26,
          y: cy - 8,
          vx: (Math.random() - 0.5) * 32,
          vy: -38 - Math.random() * 55,
          size: 1.5 + Math.random() * 2,
          alpha: 0.9,
          color: Math.random() > 0.4 ? '#FDE68A' : '#F97316'
        });
      }
      for (const e of sim.embers) {
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.alpha -= dt * 0.85;
      }
      sim.embers = sim.embers.filter((e) => e.alpha > 0);

      for (const n of sim.notes) {
        n.y += n.vy * dt;
        n.alpha -= dt * 0.95;
      }
      sim.notes = sim.notes.filter((n) => n.alpha > 0);
      if (sim.rings.length > 24) {
        sim.rings.splice(0, sim.rings.length - 24);
      }

      // Sync lightweight React HUD at ~10Hz
      hudSyncAcc += dt;
      if (hudSyncAcc >= 0.1) {
        hudSyncAcc = 0;
        setHudScore(sim.score);
        setHudCombo(sim.combo);
        setHudMaxCombo(sim.maxCombo);
        setHudPerfects(sim.perfects);
        setHudFireLevel(Math.round(sim.fireLevel));
        setHudTimeLeft(Math.ceil(sim.timeLeft));
      }

      // Check round completion
      if (sim.timeLeft <= 0) {
        sim.running = false;
        setHudScore(sim.score);
        setHudMaxCombo(sim.maxCombo);
        setHudPerfects(sim.perfects);
        setHudFireLevel(Math.round(sim.fireLevel));
        setHudTimeLeft(0);
        if (sim.score > bestScore) {
          setIsNewBest(true);
        }
        onRecordDanceScore(sim.score);
        audioEngine.playUnlockFanfare();
        setScreen('ROUND_SUMMARY');
        return;
      }

      // --- RENDER 2D SCENE ---
      ctx.save();
      ctx.scale(dpr, dpr);

      // Night highland sky & courtyard ground (cached gradient)
      ctx.fillStyle = cachedBgGrad || '#1B1512';
      ctx.fillRect(0, 0, width, height);

      // Subtle Nhà Rông silhouette in top-left & Ngọc Linh ridge
      ctx.fillStyle = '#14100E';
      ctx.beginPath();
      ctx.moveTo(0, 125);
      ctx.lineTo(width * 0.2, 84);
      ctx.lineTo(width * 0.45, 112);
      ctx.lineTo(width * 0.72, 76);
      ctx.lineTo(width, 118);
      ctx.lineTo(width, 160);
      ctx.lineTo(0, 160);
      ctx.closePath();
      ctx.fill();

      // Nhà Rông tall axe-blade roof silhouette
      ctx.fillStyle = '#0B0908';
      ctx.beginPath();
      ctx.moveTo(cx - width * 0.34, 128);
      ctx.lineTo(cx - width * 0.25, 34);
      ctx.lineTo(cx - width * 0.16, 128);
      ctx.closePath();
      ctx.fill();

      // Warm radial bonfire light cast across the courtyard
      const fireScale = 0.75 + (sim.fireLevel / 100) * 0.55;
      const fireGlow = ctx.createRadialGradient(
        cx,
        cy,
        12,
        cx,
        cy,
        orbitRadius * 1.45 * fireScale
      );
      fireGlow.addColorStop(0, 'rgba(251, 191, 36, 0.36)');
      fireGlow.addColorStop(0.45, 'rgba(234, 88, 12, 0.16)');
      fireGlow.addColorStop(1, 'rgba(28, 25, 23, 0)');
      ctx.fillStyle = fireGlow;
      ctx.beginPath();
      ctx.ellipse(cx, cy, orbitRadius * 1.5, orbitRadius * 1.08, 0, 0, Math.PI * 2);
      ctx.fill();

      // Target Xoang Circle Orbit Ring
      ctx.save();
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.22)';
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 7]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, orbitRadius, orbitRadius * 0.72, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Expanding Gong Beat Rings
      for (const r of sim.rings) {
        const dist = Math.abs(r.radius - orbitRadius);
        const nearTarget = dist < orbitRadius * 0.16;
        ctx.save();
        ctx.strokeStyle = r.hit
          ? 'rgba(134, 239, 172, 0.55)'
          : nearTarget
            ? 'rgba(253, 224, 71, 0.85)'
            : 'rgba(245, 158, 11, 0.42)';
        ctx.lineWidth = nearTarget ? 3.5 : 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, r.radius, r.radius * 0.72, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Collectible Golden Sparks on Orbit
      for (const s of sim.sparks) {
        const sx = cx + Math.cos(s.angle) * orbitRadius;
        const sy = cy + Math.sin(s.angle) * orbitRadius * 0.72;
        const pulse = 1 + Math.sin(now * 0.008) * 0.2;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.scale(pulse, pulse);
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(8, 0);
        ctx.lineTo(0, 10);
        ctx.lineTo(-8, 0);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FEF9C3';
        ctx.beginPath();
        ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Build depth-sorted render list (6 Fellow Ethnic Dancers + Central Fire + Player Dancer)
      type Drawable = { y: number; draw: () => void };
      const drawables: Drawable[] = [];

      // 6 Fellow Dancers (representing the other 6 ethnic groups)
      fellowIds.forEach((ethId, idx) => {
        const angle = -sim.stepPhase * 0.085 + ((idx + 1) * Math.PI * 2) / 7 + Math.PI / 2;
        const dx = cx + Math.cos(angle) * orbitRadius;
        const dy = cy + Math.sin(angle) * orbitRadius * 0.72;
        drawables.push({
          y: dy,
          draw: () =>
            drawDancerSprite(
              ctx,
              dx,
              dy,
              COSTUME_PALETTES[ethId],
              sim.stepPhase + idx * 0.7,
              0,
              false,
              0.94
            )
        });
      });

      // Player Dancer wearing chosen ethnic costume
      const playerX = cx + Math.cos(sim.playerAngle) * orbitRadius;
      const playerY = cy + Math.sin(sim.playerAngle) * orbitRadius * 0.72;
      drawables.push({
        y: playerY,
        draw: () =>
          drawDancerSprite(
            ctx,
            playerX,
            playerY,
            COSTUME_PALETTES[chosenEthnicRef.current],
            sim.stepPhase,
            sim.flourishTimer,
            true,
            1.14
          )
      });

      // Central Sacred Bonfire
      drawables.push({
        y: cy,
        draw: () => {
          // Stone ring & firewood logs
          ctx.save();
          ctx.translate(cx, cy);
          for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI * 2) / 8;
            ctx.fillStyle = '#57534E';
            ctx.beginPath();
            ctx.ellipse(Math.cos(a) * 26, Math.sin(a) * 14 + 6, 7, 4.5, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.strokeStyle = '#5C3A21';
          ctx.lineWidth = 6.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-20, 8);
          ctx.lineTo(18, -2);
          ctx.moveTo(20, 8);
          ctx.lineTo(-18, -2);
          ctx.stroke();

          // Multi-layered flickering flame
          const sway = Math.sin(now * 0.012) * 5;
          const fh = (36 + (sim.fireLevel / 100) * 28) * (1 + Math.sin(now * 0.018) * 0.08);
          ctx.fillStyle = 'rgba(234, 88, 12, 0.92)';
          ctx.beginPath();
          ctx.moveTo(-20, 4);
          ctx.quadraticCurveTo(-22, -fh * 0.55, sway, -fh);
          ctx.quadraticCurveTo(22, -fh * 0.55, 20, 4);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = 'rgba(251, 191, 36, 0.95)';
          ctx.beginPath();
          ctx.moveTo(-12, 4);
          ctx.quadraticCurveTo(-12, -fh * 0.45, sway * 0.7, -fh * 0.72);
          ctx.quadraticCurveTo(12, -fh * 0.45, 12, 4);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = '#FEF9C3';
          ctx.beginPath();
          ctx.moveTo(-6, 4);
          ctx.quadraticCurveTo(-5, -fh * 0.25, sway * 0.4, -fh * 0.42);
          ctx.quadraticCurveTo(5, -fh * 0.25, 6, 4);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      });

      drawables.sort((a, b) => a.y - b.y);
      for (const item of drawables) {
        item.draw();
      }

      // Rising Embers
      for (const e of sim.embers) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, e.alpha);
        ctx.fillStyle = e.color;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Floating Score Popups
      for (const n of sim.notes) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, n.alpha);
        ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = n.color;
        ctx.fillText(n.text, n.x, n.y);
        ctx.restore();
      }

      ctx.restore();
      animId = requestAnimationFrame(frame);
    };

    const onVisibilityChange = () => {
      isHidden = document.visibilityState === 'hidden';
      if (!isHidden) {
        if (!animId && simRef.current.running) {
          lastTs = performance.now();
          animId = requestAnimationFrame(frame);
        }
      } else if (animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    if (!isHidden) {
      animId = requestAnimationFrame(frame);
    }

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener('resize', syncCanvasSize);
      }
      if (animId) cancelAnimationFrame(animId);
      keysRef.current = { left: false, right: false };
    };
  }, [open, screen, bestScore, onRecordDanceScore, spawnFloatingNote]);

  if (!open) return null;

  const activePalette = COSTUME_PALETTES[chosenEthnicId];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#141110] text-[#FBF9F5] flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Trò chơi 2D Múa Xoang quanh đống lửa mặc sắc phục dân tộc tự chọn"
    >
      {/* Top Unobtrusive Game HUD */}
      <div className="shrink-0 h-14 px-4 sm:px-6 border-b border-[#3A3430] bg-[#1C1917] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <Flame className="w-4 h-4 text-[#F59E0B] shrink-0" />
          <span className="font-serif text-sm sm:text-base font-semibold text-[#FBF9F5] truncate">
            Múa Xoang Quanh Đống Lửa · 2D
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span className="hidden sm:inline font-mono text-xs text-[#FDE68A] tabular-nums">
            Kỷ lục: {Math.max(bestScore, hudScore).toLocaleString('vi-VN')}đ
          </span>

          <button
            type="button"
            onClick={onToggleMute}
            className="p-2 rounded border border-[#44403C] hover:bg-[#292524] text-[#E7E0D3] cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center"
            aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              simRef.current.running = false;
              onClose();
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#44403C] hover:bg-[#292524] text-xs font-medium text-[#E7E0D3] cursor-pointer min-h-[36px]"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Thoát</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto flex flex-col">
        {/* SCREEN 1: TITLE MENU & 7 ETHNIC COSTUME SELECTOR */}
        {screen === 'TITLE_MENU' && (
          <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-5 sm:py-7 space-y-5">
            <div className="rounded-xl border border-[#D97706]/45 bg-[#1C1917] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#FBF9F5]">
                  Múa Xoang quanh bếp lửa thiêng
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#D6CEBE]">
                  <span className="px-2.5 py-1 rounded border border-[#3A3430] bg-[#141110]">
                    ← / → Di chuyển
                  </span>
                  <span className="px-2.5 py-1 rounded border border-[#3A3430] bg-[#141110]">
                    Space / Chạm: Bắt nhịp chiêng
                  </span>
                  <span className="px-2.5 py-1 rounded border border-[#3A3430] bg-[#141110]">
                    45 giây
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={startRound}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-[#FBF9F5] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[48px] shrink-0"
              >
                <Play className="w-4 h-4" />
                Múa ngay ({activePalette.name})
              </button>
            </div>

            {/* 7 Ethnic Costumes Selector Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#A8A29E]">
                <span className="font-semibold text-[#E7E0D3] uppercase tracking-wider">
                  Trang phục múa Xoang (7 dân tộc)
                </span>
                <span>{activePalette.name}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {ETHNIC_GROUPS.map((group) => {
                  const palette = COSTUME_PALETTES[group.id];
                  const selected = chosenEthnicId === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setChosenEthnicId(group.id)}
                      className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex items-center gap-3 min-h-[92px] ${
                        selected
                          ? 'border-[#F59E0B] bg-[#29231E]'
                          : 'border-[#3A3430] bg-[#1C1917] hover:bg-[#24201E]'
                      }`}
                    >
                      <CostumeMiniPreview palette={palette} selected={selected} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-serif text-base font-semibold text-[#FBF9F5]">
                            {group.name}
                          </span>
                          {selected && (
                            <span className="text-[10px] font-mono font-semibold text-[#F59E0B] uppercase">
                              Chọn
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#E7E0D3] mt-0.5 line-clamp-2 leading-snug">
                          {palette.costumeLabel}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 2: ACTIVE 2D CAMPFIRE DANCE ARENA */}
        {screen === 'PLAYING' && (
          <div className="flex-1 flex flex-col max-w-5xl w-full mx-auto px-3 sm:px-6 py-3 gap-3 min-h-0">
            {/* Compact Live Arena HUD */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="px-3.5 py-2 rounded-lg border border-[#3A3430] bg-[#1C1917] flex items-center justify-between">
                <span className="text-[#A8A29E]">Sắc phục</span>
                <span className="font-semibold text-[#FDE68A]">{activePalette.name}</span>
              </div>
              <div className="px-3.5 py-2 rounded-lg border border-[#3A3430] bg-[#1C1917] flex items-center justify-between">
                <span className="text-[#A8A29E]">Điểm múa</span>
                <span className="font-mono font-bold text-[#F59E0B] tabular-nums">
                  {hudScore.toLocaleString('vi-VN')}
                </span>
              </div>
              <div className="px-3.5 py-2 rounded-lg border border-[#3A3430] bg-[#1C1917] flex items-center justify-between">
                <span className="text-[#A8A29E]">Chuỗi nhịp / Lửa</span>
                <span className="font-mono font-semibold text-[#86EFAC] tabular-nums">
                  ×{Math.min(4, 1 + Math.floor(hudCombo / 4))} ({hudCombo}) · {hudFireLevel}%
                </span>
              </div>
              <div className="px-3.5 py-2 rounded-lg border border-[#3A3430] bg-[#1C1917] flex items-center justify-between">
                <span className="text-[#A8A29E]">Thời gian</span>
                <span className="font-mono font-bold text-[#FBF9F5] tabular-nums">
                  00:{String(hudTimeLeft).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* 2D Canvas Stage */}
            <div className="relative flex-1 min-h-[320px] rounded-xl border border-[#3A3430] bg-[#0F0D0C] overflow-hidden">
              <canvas
                ref={canvasRef}
                onClick={triggerXoangBeatAction}
                className="w-full h-full block cursor-pointer touch-none"
              />
            </div>

            {/* Touch & Mouse Control Deck */}
            <div className="flex items-center justify-between gap-2.5 pb-1">
              <button
                type="button"
                onPointerDown={() => {
                  keysRef.current.left = true;
                }}
                onPointerUp={() => {
                  keysRef.current.left = false;
                }}
                onPointerLeave={() => {
                  keysRef.current.left = false;
                }}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-[#44403C] bg-[#1C1917] active:bg-[#2E2926] text-xs sm:text-sm font-medium text-[#E7E0D3] cursor-pointer min-h-[48px] select-none"
              >
                <ChevronLeft className="w-4 h-4" />
                Bước trái (A/←)
              </button>

              <button
                type="button"
                onClick={triggerXoangBeatAction}
                className="flex-[2] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#9A2E20] hover:bg-[#B23525] active:scale-[0.98] text-[#FBF9F5] text-sm font-semibold cursor-pointer min-h-[48px] select-none shadow-lg"
              >
                <Sparkles className="w-4 h-4 text-[#FDE68A]" />
                Nhấn Nhịp Múa Xoang (Space)
              </button>

              <button
                type="button"
                onPointerDown={() => {
                  keysRef.current.right = true;
                }}
                onPointerUp={() => {
                  keysRef.current.right = false;
                }}
                onPointerLeave={() => {
                  keysRef.current.right = false;
                }}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-[#44403C] bg-[#1C1917] active:bg-[#2E2926] text-xs sm:text-sm font-medium text-[#E7E0D3] cursor-pointer min-h-[48px] select-none"
              >
                Bước phải (D/→)
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 3: ROUND SUMMARY */}
        {screen === 'ROUND_SUMMARY' && (
          <div className="max-w-xl mx-auto w-full px-4 sm:px-6 py-10">
            <div className="rounded-xl border border-[#D97706]/55 bg-[#1C1917] p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-xl border border-[#3A3430] bg-[#141110]">
                  <CostumeMiniPreview palette={activePalette} selected />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                    {ETHNIC_GROUP_MAP[chosenEthnicId]?.name}
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#FBF9F5] mt-0.5">
                    {isNewBest ? 'Kỷ lục mới!' : 'Hoàn thành vòng múa'}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 p-4 rounded-lg border border-[#3A3430] bg-[#141110]">
                <div>
                  <span className="text-[11px] text-[#A8A29E] block">Điểm</span>
                  <span className="font-mono text-xl font-bold text-[#F59E0B] tabular-nums">
                    {hudScore.toLocaleString('vi-VN')}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-[#A8A29E] block">Hoàn hảo</span>
                  <span className="font-mono text-xl font-bold text-[#86EFAC] tabular-nums">
                    {hudPerfects}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-[#A8A29E] block">Chuỗi</span>
                  <span className="font-mono text-xl font-bold text-[#FBF9F5] tabular-nums">
                    {hudMaxCombo}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={startRound}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-[#FBF9F5] text-sm font-medium cursor-pointer min-h-[44px]"
                >
                  <RotateCcw className="w-4 h-4" />
                  Múa lại
                </button>
                <button
                  type="button"
                  onClick={() => setScreen('TITLE_MENU')}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-[#44403C] hover:bg-[#292524] text-[#E7E0D3] text-sm font-medium cursor-pointer min-h-[44px]"
                >
                  Đổi trang phục
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-[#44403C] hover:bg-[#292524] text-[#A8A29E] text-sm font-medium cursor-pointer min-h-[44px]"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
