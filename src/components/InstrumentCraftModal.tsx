import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Hammer,
  Music,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { useVisualEffects } from '../contexts/VisualEffectsContext';
import { ETHNIC_GROUP_MAP } from '../data/ethnicGroups';
import type { EthnicGroupId } from '../types/cultural';
import { audioEngine } from '../utils/audioEngine';
import { BrocadeDivider } from './BrocadeVisuals';

interface InstrumentCraftModalProps {
  open: boolean;
  defaultEthnicId?: EthnicGroupId;
  isMuted: boolean;
  onToggleMute: () => void;
  onRecordPlayActivity?: () => void;
  onClose: () => void;
}

interface CraftPartDef {
  id: string;
  label: string;
  targetValue: number; // 0..100 slider scale
  targetFreq: number;
  noteName: string;
}

interface CraftInstrumentSpec {
  id: string;
  name: string;
  ethnicId: EthnicGroupId;
  kind: 'bamboo-tubes' | 'gourd-strings';
  shortDesc: string;
  culturalNote: string;
  materials: Array<{ id: string; title: string; detail: string }>;
  parts: CraftPartDef[];
  sampleSequence: number[]; // indices into parts
}

const CRAFT_STORAGE_KEY = 'tqn_crafted_instruments_v1';

const INSTRUMENT_SPECS: CraftInstrumentSpec[] = [
  {
    id: 'trung-bana',
    name: 'Đàn T’rưng (Ba Na)',
    ethnicId: 'ba-na',
    kind: 'bamboo-tubes',
    shortDesc: 'Cắt vát 6 ống lồ ô bậc thang & buộc dây mây thành dàn gõ thanh thoát.',
    culturalNote:
      'Ống dài cho âm trầm, ống ngắn cho âm cao. Đầu ống được vát chéo 45° tạo âm vang giòn như tiếng suối Đăk Bla.',
    materials: [
      {
        id: 'bamboo',
        title: 'Ống nứa lồ ô già gác bếp',
        detail: 'Chọn ống khô đều, không nứt mắt để tiếng vang đanh và bền.'
      },
      {
        id: 'rattan',
        title: 'Dây mây rừng chẻ lạt',
        detail: 'Buộc treo song song hai hàng giữ khoảng trống cho ống dao động tự do.'
      },
      {
        id: 'mallet',
        title: 'Dùi gõ gỗ nhẹ bọc mây',
        detail: 'Gõ vào phần lưng ống vát để kích hoạt cột khí cộng hưởng.'
      }
    ],
    parts: [
      { id: 't1', label: 'Ống 1', targetValue: 86, targetFreq: 523.25, noteName: 'C5' },
      { id: 't2', label: 'Ống 2', targetValue: 74, targetFreq: 587.33, noteName: 'D5' },
      { id: 't3', label: 'Ống 3', targetValue: 62, targetFreq: 659.25, noteName: 'E5' },
      { id: 't4', label: 'Ống 4', targetValue: 48, targetFreq: 783.99, noteName: 'G5' },
      { id: 't5', label: 'Ống 5', targetValue: 36, targetFreq: 880.0, noteName: 'A5' },
      { id: 't6', label: 'Ống 6', targetValue: 22, targetFreq: 1046.5, noteName: 'C6' }
    ],
    sampleSequence: [0, 1, 2, 3, 4, 3, 2, 0]
  },
  {
    id: 'klongput-xodang',
    name: 'Đàn Klong Put (Xơ Đăng)',
    ethnicId: 'xo-dang',
    kind: 'bamboo-tubes',
    shortDesc: 'Sắp xếp 5 ống nứa cộng hưởng hơi — vỗ tay trước miệng ống không cần dùi.',
    culturalNote:
      'Luồng khí nén từ lòng bàn tay khum đẩy vào miệng ống thông suốt tạo nên âm trầm ấm áp đặc trưng vùng Ngọc Linh.',
    materials: [
      {
        id: 'tubes',
        title: '5 ống nứa thông hai đầu',
        detail: 'Độ dài từ 40–95 cm quyết định cao độ cột khí cộng hưởng.'
      },
      {
        id: 'rack',
        title: 'Giá đỡ tre giữ ngang',
        detail: 'Đặt các ống song song cao ngang tầm tay vỗ của người chơi.'
      },
      {
        id: 'bevel',
        title: 'Cạo mỏng miệng ống đón hơi',
        detail: 'Làm nhẵn mép ống giúp luồng hơi vỗ tay đi vào êm ái.'
      }
    ],
    parts: [
      { id: 'k1', label: 'Ống 1', targetValue: 88, targetFreq: 293.66, noteName: 'D4' },
      { id: 'k2', label: 'Ống 2', targetValue: 72, targetFreq: 329.63, noteName: 'E4' },
      { id: 'k3', label: 'Ống 3', targetValue: 56, targetFreq: 392.0, noteName: 'G4' },
      { id: 'k4', label: 'Ống 4', targetValue: 40, targetFreq: 440.0, noteName: 'A4' },
      { id: 'k5', label: 'Ống 5', targetValue: 24, targetFreq: 523.25, noteName: 'C5' }
    ],
    sampleSequence: [0, 1, 2, 3, 4, 2, 1, 0]
  },
  {
    id: 'dinhtut-gietrieng',
    name: 'Dàn Đinh Tút (Giẻ Triêng)',
    ethnicId: 'gie-trieng',
    kind: 'bamboo-tubes',
    shortDesc: 'Chế tác dàn 6 ống thổi tập thể cho lễ hội Cha Kchah vùng thung lũng Pô Kô.',
    culturalNote:
      'Mỗi người thổi một ống nứa có đốt kín ở đáy; 6 ống hòa âm nối tiếp nhau tạo bè vang vọng giữa núi cao.',
    materials: [
      {
        id: 'nodes',
        title: 'Ống nứa giữ lại đốt đáy',
        detail: 'Đốt kín ở đáy đóng vai trò hộp phản xạ sóng âm ống kín.'
      },
      {
        id: 'mouth',
        title: 'Miệng thổi cắt vát nhẹ',
        detail: 'Giúp người chơi thổi nhẹ vẫn bắt âm tròn đầy.'
      },
      {
        id: 'mark',
        title: 'Khắc dấu hoa văn mai rùa',
        detail: 'Đánh dấu thứ tự cao độ cho từng thành viên trong đội hòa tấu.'
      }
    ],
    parts: [
      { id: 'd1', label: 'Ống 1', targetValue: 86, targetFreq: 261.63, noteName: 'C4' },
      { id: 'd2', label: 'Ống 2', targetValue: 73, targetFreq: 293.66, noteName: 'D4' },
      { id: 'd3', label: 'Ống 3', targetValue: 60, targetFreq: 329.63, noteName: 'E4' },
      { id: 'd4', label: 'Ống 4', targetValue: 46, targetFreq: 392.0, noteName: 'G4' },
      { id: 'd5', label: 'Ống 5', targetValue: 34, targetFreq: 440.0, noteName: 'A4' },
      { id: 'd6', label: 'Ống 6', targetValue: 20, targetFreq: 523.25, noteName: 'C5' }
    ],
    sampleSequence: [0, 2, 3, 5, 3, 2, 0]
  },
  {
    id: 'brooc-hre',
    name: 'Đàn Broóc (Hrê)',
    ethnicId: 'hre',
    kind: 'gourd-strings',
    shortDesc: 'Ghép quả bầu khô cộng hưởng vào cần trúc & lên 4 dây gảy hát Ta-lêu.',
    culturalNote:
      'Quả bầu khô cắt miệng tròn áp sát vào ngực nghệ nhân khi gảy, tạo hiệu ứng đóng mở âm sắc tự tình.',
    materials: [
      {
        id: 'gourd',
        title: 'Quả bầu khô phơi già',
        detail: 'Khoét miệng tròn đều ở đáy tạo hộp cộng hưởng ấm.'
      },
      {
        id: 'neck',
        title: 'Cần trúc thẳng gắn phím sáp ong',
        detail: 'Định vị từng quãng nốt ngũ cung chuẩn mực.'
      },
      {
        id: 'strings',
        title: 'Dây tơ mảnh & khóa gỗ vặn',
        detail: 'Căng dây vừa độ để tiếng gảy ngân sâu không đứt.'
      }
    ],
    parts: [
      { id: 'b1', label: 'Dây 1', targetValue: 30, targetFreq: 329.63, noteName: 'E4' },
      { id: 'b2', label: 'Dây 2', targetValue: 50, targetFreq: 392.0, noteName: 'G4' },
      { id: 'b3', label: 'Dây 3', targetValue: 68, targetFreq: 440.0, noteName: 'A4' },
      { id: 'b4', label: 'Dây 4', targetValue: 86, targetFreq: 523.25, noteName: 'C5' }
    ],
    sampleSequence: [0, 1, 2, 3, 2, 1, 0]
  },
  {
    id: 'goong-giarai',
    name: 'Đàn Goong (Gia Rai)',
    ethnicId: 'gia-rai',
    kind: 'gourd-strings',
    shortDesc: 'Gắn bầu cộng hưởng vào thân ống tre & căng 5 dây đồng vang sáng.',
    culturalNote:
      'Tiếng đàn Goong rộn rã thường vang lên bên bến nước và dưới mái nhà dài Gia Rai ven sông Sê San.',
    materials: [
      {
        id: 'body',
        title: 'Thân ống tre thẳng dài',
        detail: 'Đục lỗ thoát âm dọc thân giữ độ vang tự nhiên.'
      },
      {
        id: 'gourd',
        title: 'Bầu khô gắn đầu thân đàn',
        detail: 'Khuếch đại âm thanh vang xa giữa đêm núi rừng.'
      },
      {
        id: 'wire',
        title: '5 dây kim loại & con ngựa tre',
        detail: 'Nâng dây tạo âm sắc sáng khỏe khi gảy bằng móng tay.'
      }
    ],
    parts: [
      { id: 'g1', label: 'Dây 1', targetValue: 26, targetFreq: 196.0, noteName: 'G3' },
      { id: 'g2', label: 'Dây 2', targetValue: 44, targetFreq: 246.94, noteName: 'B3' },
      { id: 'g3', label: 'Dây 3', targetValue: 60, targetFreq: 293.66, noteName: 'D4' },
      { id: 'g4', label: 'Dây 4', targetValue: 76, targetFreq: 392.0, noteName: 'G4' },
      { id: 'g5', label: 'Dây 5', targetValue: 90, targetFreq: 440.0, noteName: 'A4' }
    ],
    sampleSequence: [0, 1, 2, 3, 4, 3, 2, 0]
  }
];

type CraftStage = 'MATERIALS' | 'TUNE' | 'PLAY';

export const InstrumentCraftModal: React.FC<InstrumentCraftModalProps> = ({
  open,
  defaultEthnicId = 'ba-na',
  isMuted,
  onToggleMute,
  onRecordPlayActivity,
  onClose
}) => {
  const { isReduced } = useVisualEffects();

  const initialInstrumentId = useMemo(() => {
    const match = INSTRUMENT_SPECS.find((s) => s.ethnicId === defaultEthnicId);
    return match ? match.id : INSTRUMENT_SPECS[0].id;
  }, [defaultEthnicId]);

  const [selectedId, setSelectedId] = useState<string>(initialInstrumentId);
  const [stage, setStage] = useState<CraftStage>('MATERIALS');
  const [checkedMaterials, setCheckedMaterials] = useState<Record<string, boolean>>({});
  const [partValues, setPartValues] = useState<Record<string, number>>({});
  const [activePadIndex, setActivePadIndex] = useState<number | null>(null);
  const [challengeActive, setChallengeActive] = useState(false);
  const [challengeStep, setChallengeStep] = useState(0);
  const [challengeCompleted, setChallengeCompleted] = useState(false);
  const [showCraftNote, setShowCraftNote] = useState(false);

  const [craftedIds, setCraftedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(CRAFT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed as string[];
      }
    } catch {
      // Ignore storage error
    }
    return [];
  });

  const sampleTimersRef = useRef<number[]>([]);

  const spec = useMemo(
    () => INSTRUMENT_SPECS.find((s) => s.id === selectedId) || INSTRUMENT_SPECS[0],
    [selectedId]
  );

  const clearTimers = useCallback(() => {
    sampleTimersRef.current.forEach((t) => window.clearTimeout(t));
    sampleTimersRef.current = [];
  }, []);

  const initPartsForSpec = useCallback((targetSpec: CraftInstrumentSpec) => {
    const initialVals: Record<string, number> = {};
    targetSpec.parts.forEach((p, idx) => {
      // Offset slightly so the player actively trims/tunes each part
      const offset = idx % 2 === 0 ? -14 : 14;
      initialVals[p.id] = Math.max(12, Math.min(94, p.targetValue + offset));
    });
    setPartValues(initialVals);
    setCheckedMaterials({});
    setStage('MATERIALS');
    setChallengeActive(false);
    setChallengeStep(0);
    setChallengeCompleted(false);
    setActivePadIndex(null);
  }, []);

  useEffect(() => {
    if (open) {
      const matched = INSTRUMENT_SPECS.find((s) => s.ethnicId === defaultEthnicId) || INSTRUMENT_SPECS[0];
      setSelectedId(matched.id);
      initPartsForSpec(matched);
    } else {
      clearTimers();
      audioEngine.stopFolkPreview();
    }
  }, [open, defaultEthnicId, initPartsForSpec, clearTimers]);

  useEffect(() => {
    return () => {
      clearTimers();
      audioEngine.stopFolkPreview();
    };
  }, [clearTimers]);

  // Compute live frequency from current slider value vs target
  const getPartActualFreq = useCallback(
    (part: CraftPartDef) => {
      const val = partValues[part.id] ?? part.targetValue;
      const diff = val - part.targetValue;
      // Shorter length or higher tension raises pitch slightly
      const ratio = spec.kind === 'bamboo-tubes' ? 1 - diff * 0.0045 : 1 + diff * 0.0045;
      return Math.max(110, part.targetFreq * ratio);
    },
    [partValues, spec.kind]
  );

  const isPartTuned = useCallback(
    (part: CraftPartDef) => {
      const val = partValues[part.id] ?? 0;
      return Math.abs(val - part.targetValue) <= 5;
    },
    [partValues]
  );

  const allMaterialsReady = spec.materials.every((m) => checkedMaterials[m.id]);
  const tunedCount = spec.parts.filter((p) => isPartTuned(p)).length;
  const allTuned = tunedCount === spec.parts.length;

  const markCrafted = useCallback(
    (instId: string) => {
      setCraftedIds((prev) => {
        if (prev.includes(instId)) return prev;
        const next = [...prev, instId];
        try {
          localStorage.setItem(CRAFT_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage error
        }
        return next;
      });
      onRecordPlayActivity?.();
    },
    [onRecordPlayActivity]
  );

  const playPad = useCallback(
    (index: number) => {
      const part = spec.parts[index];
      if (!part) return;
      if (isMuted) {
        onToggleMute();
      }
      const freq = stage === 'PLAY' ? part.targetFreq : getPartActualFreq(part);
      audioEngine.playCraftedNote(spec.ethnicId, freq, 0.52);
      setActivePadIndex(index);
      const t = window.setTimeout(() => {
        setActivePadIndex((curr) => (curr === index ? null : curr));
      }, 220);
      sampleTimersRef.current.push(t);

      if (stage === 'PLAY' && challengeActive) {
        const expectedIdx = spec.sampleSequence[challengeStep];
        if (index === expectedIdx) {
          const nextStep = challengeStep + 1;
          if (nextStep >= spec.sampleSequence.length) {
            setChallengeActive(false);
            setChallengeCompleted(true);
            audioEngine.playUnlockFanfare();
            markCrafted(spec.id);
          } else {
            setChallengeStep(nextStep);
          }
        }
      }
    },
    [
      spec,
      stage,
      isMuted,
      onToggleMute,
      getPartActualFreq,
      challengeActive,
      challengeStep,
      markCrafted
    ]
  );

  // Keyboard shortcuts (Esc to close, 1..6 to play notes in PLAY stage)
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        clearTimers();
        audioEngine.stopFolkPreview();
        onClose();
        return;
      }
      if (stage === 'PLAY' && /^[1-6]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < spec.parts.length) {
          e.preventDefault();
          playPad(idx);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, stage, spec.parts.length, playPad, clearTimers, onClose]);

  if (!open) return null;

  const group = ETHNIC_GROUP_MAP[spec.ethnicId];

  const handleSelectInstrument = (newSpec: CraftInstrumentSpec) => {
    clearTimers();
    audioEngine.stopFolkPreview();
    setSelectedId(newSpec.id);
    setShowCraftNote(false);
    initPartsForSpec(newSpec);
  };

  const handleToggleMaterial = (matId: string) => {
    audioEngine.playCraftStepSound();
    setCheckedMaterials((prev) => ({ ...prev, [matId]: !prev[matId] }));
  };

  const handleAutoSelectMaterials = () => {
    audioEngine.playCraftStepSound();
    const next: Record<string, boolean> = {};
    spec.materials.forEach((m) => {
      next[m.id] = true;
    });
    setCheckedMaterials(next);
  };

  const handleSnapAllTuning = () => {
    clearTimers();
    const exact: Record<string, number> = {};
    spec.parts.forEach((p, idx) => {
      exact[p.id] = p.targetValue;
      const t = window.setTimeout(() => {
        if (!isMuted) {
          audioEngine.playCraftedNote(spec.ethnicId, p.targetFreq, 0.4);
        }
      }, idx * 120);
      sampleTimersRef.current.push(t);
    });
    setPartValues(exact);
  };

  const handleFinishCraft = () => {
    audioEngine.playUnlockFanfare();
    markCrafted(spec.id);
    setStage('PLAY');
  };

  const handlePlaySampleMelody = () => {
    clearTimers();
    if (isMuted) onToggleMute();
    spec.sampleSequence.forEach((partIdx, stepIdx) => {
      const part = spec.parts[partIdx];
      if (!part) return;
      const t = window.setTimeout(() => {
        audioEngine.playCraftedNote(spec.ethnicId, part.targetFreq, 0.45);
        setActivePadIndex(partIdx);
      }, stepIdx * 340);
      sampleTimersRef.current.push(t);
    });
    const endTimer = window.setTimeout(() => setActivePadIndex(null), spec.sampleSequence.length * 340 + 250);
    sampleTimersRef.current.push(endTimer);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex flex-col overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="instrument-craft-title"
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-30 bg-[#14110F]/95 border-b border-[#D97706]/35 px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Hammer className="w-4 h-4 text-[#F59E0B] shrink-0" />
          <h2
            id="instrument-craft-title"
            className="font-serif text-sm sm:text-base font-semibold text-[#FDE68A] truncate"
          >
            Xưởng Chế Tác Nhạc Cụ 2D Tây Quảng Ngãi
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden md:inline font-mono text-xs text-[#D6CEBE] tabular-nums">
            Đã hoàn thành {craftedIds.length}/{INSTRUMENT_SPECS.length} nhạc cụ
          </span>

          <button
            type="button"
            onClick={onToggleMute}
            className="p-2 rounded border border-[#44403C] bg-[#1C1917] hover:bg-[#292524] text-[#E7E0D3] cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center"
            aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              clearTimers();
              audioEngine.stopFolkPreview();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#D97706]/45 bg-[#241E1A] hover:bg-[#322923] text-xs font-medium text-[#FBF9F5] cursor-pointer whitespace-nowrap min-h-[36px]"
          >
            <X className="w-4 h-4" />
            Đóng xưởng (Esc)
          </button>
        </div>
      </div>

      {/* Instrument Selector Tabs */}
      <div className="bg-[#191512] border-b border-[#3A3430] px-4 sm:px-6 py-2.5">
        <div className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto">
          {INSTRUMENT_SPECS.map((item) => {
            const active = item.id === spec.id;
            const done = craftedIds.includes(item.id);
            const eth = ETHNIC_GROUP_MAP[item.ethnicId];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectInstrument(item)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer min-h-[36px] border transition-colors ${
                  active
                    ? 'border-[#F59E0B] bg-[#312416] text-[#FDE68A]'
                    : 'border-[#3A3430] bg-[#1C1917] text-[#D6CEBE] hover:text-[#FBF9F5]'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-xs shrink-0"
                  style={{ backgroundColor: eth?.accentHex || '#F59E0B' }}
                  aria-hidden="true"
                />
                <span>{item.name}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#86EFAC] shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Crafting Workbench */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 space-y-6">
        {/* Progress Stepper */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { key: 'MATERIALS' as CraftStage, num: '01', label: 'Chọn vật liệu tự nhiên' },
            { key: 'TUNE' as CraftStage, num: '02', label: 'Chế tác & Chỉnh cao độ' },
            { key: 'PLAY' as CraftStage, num: '03', label: 'Diễn tấu nhạc cụ 2D' }
          ].map((step) => {
            const active = stage === step.key;
            const unlocked =
              step.key === 'MATERIALS' ||
              (step.key === 'TUNE' && allMaterialsReady) ||
              (step.key === 'PLAY' && allTuned && allMaterialsReady);
            return (
              <button
                key={step.key}
                type="button"
                disabled={!unlocked}
                onClick={() => unlocked && setStage(step.key)}
                className={`text-left p-3 rounded-lg border transition-colors min-h-[56px] ${
                  active
                    ? 'border-[#F59E0B] bg-[#292016] text-[#FDE68A] cursor-pointer'
                    : unlocked
                      ? 'border-[#3A3430] bg-[#1C1917] text-[#E7E0D3] hover:bg-[#24201E] cursor-pointer'
                      : 'border-[#2D2824] bg-[#171412] text-[#78716C] cursor-not-allowed opacity-70'
                }`}
              >
                <p className="font-mono text-[11px] text-[#F59E0B]">BƯỚC {step.num}</p>
                <p className="text-xs sm:text-sm font-semibold truncate">{step.label}</p>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Live 2D Workbench Canvas */}
          <div className="lg:col-span-7 rounded-xl border border-[#D97706]/35 bg-[#181412] p-5 space-y-4 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
                  Cộng đồng {group?.name} · {spec.kind === 'bamboo-tubes' ? 'Nhạc cụ tre nứa' : 'Nhạc cụ dây bầu'}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FBF9F5]">
                  {spec.name}
                </h3>
              </div>

              {stage !== 'MATERIALS' && (
                <span className="font-mono text-xs text-[#FDE68A] tabular-nums">
                  Chuẩn âm: {tunedCount}/{spec.parts.length}
                </span>
              )}
            </div>

            {/* Interactive 2D Instrument SVG Workbench */}
            <div className="relative rounded-xl border border-[#3A3430] bg-[#110E0C] p-4 overflow-hidden">
              <svg
                viewBox="0 0 520 260"
                className="w-full h-auto block"
                role="img"
                aria-label={`Mô hình 2D nhạc cụ ${spec.name}`}
              >
                {/* Wooden workbench slats */}
                <rect width="520" height="260" fill="#13100E" />
                {[40, 80, 120, 160, 200].map((y) => (
                  <line key={y} x1="0" y1={y} x2="520" y2={y} stroke="#241D18" strokeWidth="1" />
                ))}

                {/* Supporting horizontal wooden rail */}
                {spec.kind === 'bamboo-tubes' ? (
                  <g>
                    <line x1="36" y1="68" x2="484" y2="68" stroke="#8C6239" strokeWidth="5" strokeLinecap="round" />
                    <line x1="36" y1="210" x2="484" y2="210" stroke="#5C3D22" strokeWidth="4" strokeLinecap="round" />

                    {spec.parts.map((part, idx) => {
                      const val = partValues[part.id] ?? part.targetValue;
                      const tuned = isPartTuned(part);
                      const isHit = activePadIndex === idx;
                      const count = spec.parts.length;
                      const x = 76 + idx * ((368) / Math.max(1, count - 1));
                      const tubeH = 60 + (val / 100) * 130;
                      const targetH = 60 + (part.targetValue / 100) * 130;
                      const topY = 46;
                      const bottomY = topY + tubeH;
                      const targetBottomY = topY + targetH;
                      const isExpectedChallenge =
                        stage === 'PLAY' && challengeActive && spec.sampleSequence[challengeStep] === idx;

                      return (
                        <g
                          key={part.id}
                          onClick={() => stage !== 'MATERIALS' && playPad(idx)}
                          className={stage !== 'MATERIALS' ? 'cursor-pointer' : ''}
                          style={{
                            transform: isHit && !isReduced ? 'translateY(3px)' : 'none',
                            transition: 'transform 120ms ease'
                          }}
                        >
                          {/* Target length dashed marker during tuning */}
                          {stage === 'TUNE' && (
                            <line
                              x1={x - 19}
                              y1={targetBottomY}
                              x2={x + 19}
                              y2={targetBottomY}
                              stroke="#F59E0B"
                              strokeWidth="1.8"
                              strokeDasharray="3 2"
                            />
                          )}

                          {/* Bamboo tube body */}
                          <rect
                            x={x - 15}
                            y={topY}
                            width="30"
                            height={tubeH}
                            rx="5"
                            fill={
                              isExpectedChallenge
                                ? '#D97706'
                                : isHit
                                  ? '#F59E0B'
                                  : tuned
                                    ? '#B47B38'
                                    : '#785A3A'
                            }
                            stroke={
                              isExpectedChallenge || isHit
                                ? '#FDE68A'
                                : tuned
                                  ? '#86EFAC'
                                  : '#A8A29E'
                            }
                            strokeWidth={isHit || isExpectedChallenge ? '2.5' : '1.5'}
                          />

                          {/* Bamboo joint rings */}
                          <line x1={x - 15} y1={topY + 28} x2={x + 15} y2={topY + 28} stroke="#452C15" strokeWidth="2" />
                          {tubeH > 105 && (
                            <line x1={x - 15} y1={topY + 86} x2={x + 15} y2={topY + 86} stroke="#452C15" strokeWidth="2" />
                          )}

                          {/* Beveled cut for T'rung */}
                          {spec.id === 'trung-bana' && (
                            <polygon
                              points={`${x - 15},${bottomY} ${x + 15},${bottomY - 16} ${x + 15},${bottomY}`}
                              fill="#13100E"
                            />
                          )}

                          {/* Rattan lashing */}
                          <line x1={x - 17} y1="68" x2={x + 17} y2="68" stroke="#FDE68A" strokeWidth="2.4" />

                          {/* Label */}
                          <text x={x} y="32" textAnchor="middle" fontSize="11" fill="#FDE68A" fontFamily="monospace">
                            {part.noteName}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                ) : (
                  <g>
                    {/* String Instrument (Brooc / Goong): Gourd resonator + Bamboo neck + Tunable strings */}
                    <circle cx="96" cy="140" r="46" fill="#7C4A21" stroke="#FDE68A" strokeWidth="2" />
                    <circle cx="96" cy="140" r="20" fill="#1E1510" stroke="#D97706" strokeWidth="1.5" />
                    <rect x="132" y="122" width="328" height="36" rx="8" fill="#9A6B39" stroke="#FDE68A" strokeWidth="1.5" />

                    {/* Strings */}
                    {spec.parts.map((part, idx) => {
                      const val = partValues[part.id] ?? part.targetValue;
                      const tuned = isPartTuned(part);
                      const isHit = activePadIndex === idx;
                      const count = spec.parts.length;
                      const y = 104 + idx * (74 / Math.max(1, count - 1));
                      const pegX = 436 - idx * 8;
                      const isExpectedChallenge =
                        stage === 'PLAY' && challengeActive && spec.sampleSequence[challengeStep] === idx;

                      return (
                        <g
                          key={part.id}
                          onClick={() => stage !== 'MATERIALS' && playPad(idx)}
                          className={stage !== 'MATERIALS' ? 'cursor-pointer' : ''}
                        >
                          {/* Invisible wider hit box */}
                          <rect x="96" y={y - 9} width="356" height="18" fill="transparent" />
                          <line
                            x1="96"
                            y1={y}
                            x2={pegX}
                            y2={y}
                            stroke={
                              isExpectedChallenge
                                ? '#F59E0B'
                                : isHit
                                  ? '#FDE68A'
                                  : tuned
                                    ? '#86EFAC'
                                    : '#D6CEBE'
                            }
                            strokeWidth={isHit || isExpectedChallenge ? '3' : '1.8'}
                          />
                          {/* Tuning peg */}
                          <circle
                            cx={pegX}
                            cy={y}
                            r="6.5"
                            fill={tuned ? '#4D7C5F' : '#B45309'}
                            stroke="#FBF9F5"
                            strokeWidth="1.2"
                          />
                          {/* Tension gauge dot */}
                          <circle cx={155 + val * 2.4} cy={y} r="3" fill="#FDE68A" />
                          <text x="468" y={y + 4} fontSize="11" fill="#FDE68A" fontFamily="monospace">
                            {part.noteName}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                )}
              </svg>

              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="text-xs text-[#A8A29E] truncate">{spec.shortDesc}</span>
                <button
                  type="button"
                  onClick={() => setShowCraftNote((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#F59E0B] hover:underline shrink-0 cursor-pointer"
                >
                  {showCraftNote ? 'Thu gọn' : 'Tìm hiểu thêm'}
                  {showCraftNote ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              {showCraftNote && (
                <p className="text-xs text-[#D6CEBE] mt-2 pt-2 border-t border-[#3A3430] leading-relaxed animate-scene-enter">
                  {spec.culturalNote}
                </p>
              )}
            </div>

            {/* Direct Playable Pads when in PLAY stage */}
            {stage === 'PLAY' && (
              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
                    Phím gõ / gảy nhạc cụ trực tiếp (Phím 1–{spec.parts.length})
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePlaySampleMelody}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#D97706]/55 bg-[#292016] hover:bg-[#35291B] text-xs font-medium text-[#FDE68A] cursor-pointer min-h-[36px]"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Nghe giai điệu mẫu
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setChallengeCompleted(false);
                        setChallengeStep(0);
                        setChallengeActive(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#9A2E20] hover:bg-[#B23525] text-xs font-medium text-[#FBF9F5] cursor-pointer min-h-[36px]"
                    >
                      <Music className="w-3.5 h-3.5" />
                      {challengeActive ? 'Đang thử thách nhịp...' : 'Thử thách diễn tấu mẫu'}
                    </button>
                  </div>
                </div>

                {challengeActive && (
                  <div className="p-3 rounded-lg border border-[#F59E0B]/55 bg-[#292016] text-xs text-[#FDE68A] flex items-center justify-between">
                    <span>
                      Nhấn theo phím đang sáng vàng: Bước{' '}
                      <strong className="font-mono tabular-nums">
                        {challengeStep + 1}/{spec.sampleSequence.length}
                      </strong>
                    </span>
                    <span className="font-mono text-[#F59E0B]">
                      {spec.parts[spec.sampleSequence[challengeStep]]?.label} (
                      {spec.parts[spec.sampleSequence[challengeStep]]?.noteName})
                    </span>
                  </div>
                )}

                {challengeCompleted && (
                  <div className="p-3 rounded-lg border border-[#4D7C5F] bg-[#1E2E23] text-xs text-[#86EFAC] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Tuyệt vời! Bạn đã diễn tấu trọn vẹn giai điệu bằng chính cây {spec.name} vừa chế tác.
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {spec.parts.map((part, idx) => {
                    const isHit = activePadIndex === idx;
                    const isExpected = challengeActive && spec.sampleSequence[challengeStep] === idx;
                    return (
                      <button
                        key={part.id}
                        type="button"
                        onClick={() => playPad(idx)}
                        className={`p-3 rounded-lg border text-center cursor-pointer transition-all min-h-[60px] ${
                          isExpected
                            ? 'border-[#F59E0B] bg-[#3B2A16] text-[#FDE68A] shadow-lg'
                            : isHit
                              ? 'border-[#FDE68A] bg-[#9A2E20] text-[#FBF9F5]'
                              : 'border-[#44403C] bg-[#1C1917] hover:bg-[#292524] text-[#FBF9F5]'
                        }`}
                      >
                        <p className="font-mono text-[11px] text-[#F59E0B]">Phím {idx + 1}</p>
                        <p className="font-serif text-base font-semibold">{part.noteName}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Step-specific Interactive Controls */}
          <div className="lg:col-span-5 rounded-xl border border-[#3A3430] bg-[#1C1917] p-5 space-y-5">
            {stage === 'MATERIALS' && (
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                  Bước 1 · Chọn đủ 3 vật liệu
                </p>

                <div className="space-y-2.5">
                  {spec.materials.map((mat) => {
                    const checked = Boolean(checkedMaterials[mat.id]);
                    return (
                      <button
                        key={mat.id}
                        type="button"
                        onClick={() => handleToggleMaterial(mat.id)}
                        className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                          checked
                            ? 'border-[#4D7C5F] bg-[#1F2922]'
                            : 'border-[#3A3430] bg-[#161311] hover:border-[#D97706]/55'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <p className="text-sm font-semibold text-[#FBF9F5]">{mat.title}</p>
                          <p className="text-xs text-[#A8A29E]">{mat.detail}</p>
                        </div>
                        <span
                          className={`w-5 h-5 rounded border shrink-0 mt-0.5 flex items-center justify-center ${
                            checked
                              ? 'border-[#86EFAC] bg-[#4D7C5F] text-white'
                              : 'border-[#57534E] bg-[#1C1917]'
                          }`}
                        >
                          {checked && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                  {!allMaterialsReady && (
                    <button
                      type="button"
                      onClick={handleAutoSelectMaterials}
                      className="px-3.5 py-2 rounded border border-[#44403C] bg-[#24201E] hover:bg-[#2F2A27] text-xs font-medium text-[#E7E0D3] cursor-pointer min-h-[38px]"
                    >
                      Chọn tất cả
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={!allMaterialsReady}
                    onClick={() => {
                      audioEngine.playCraftStepSound();
                      setStage('TUNE');
                    }}
                    className="ml-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#9A2E20] hover:bg-[#B23525] disabled:opacity-45 disabled:cursor-not-allowed text-xs sm:text-sm font-medium text-[#FBF9F5] cursor-pointer min-h-[42px]"
                  >
                    <Hammer className="w-4 h-4" />
                    Lên âm (Bước 2)
                  </button>
                </div>
              </div>
            )}

            {stage === 'TUNE' && (
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                  Bước 2 · Kéo thanh trượt tới vạch vàng
                </p>

                <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                  {spec.parts.map((part, idx) => {
                    const val = partValues[part.id] ?? part.targetValue;
                    const tuned = isPartTuned(part);
                    const actualHz = Math.round(getPartActualFreq(part));
                    return (
                      <div
                        key={part.id}
                        className={`p-3 rounded-lg border space-y-2 ${
                          tuned ? 'border-[#4D7C5F]/80 bg-[#1C241E]' : 'border-[#3A3430] bg-[#151210]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#FBF9F5]">
                            {part.label} ({part.noteName})
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] text-[#D6CEBE] tabular-nums">
                              {actualHz}/{Math.round(part.targetFreq)} Hz
                            </span>
                            <button
                              type="button"
                              onClick={() => playPad(idx)}
                              className="px-2 py-1 rounded border border-[#D97706]/50 bg-[#292016] hover:bg-[#36291B] text-[11px] text-[#FDE68A] cursor-pointer"
                            >
                              Thử
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <input
                            type="range"
                            min={12}
                            max={94}
                            value={val}
                            aria-label={`Chỉnh ${part.label}`}
                            onChange={(e) => {
                              const nextVal = Number(e.target.value);
                              setPartValues((prev) => ({ ...prev, [part.id]: nextVal }));
                              const ratio =
                                spec.kind === 'bamboo-tubes'
                                  ? 1 - (nextVal - part.targetValue) * 0.0045
                                  : 1 + (nextVal - part.targetValue) * 0.0045;
                              if (!isMuted) {
                                audioEngine.playCraftedNote(
                                  spec.ethnicId,
                                  Math.max(110, part.targetFreq * ratio),
                                  0.18
                                );
                              }
                            }}
                            className="flex-1 accent-[#F59E0B] cursor-pointer"
                          />
                          <span
                            className={`font-mono text-[11px] w-20 text-right ${
                              tuned ? 'text-[#86EFAC]' : 'text-[#F59E0B]'
                            }`}
                          >
                            {tuned ? 'Chuẩn' : val < part.targetValue ? 'Ngắn' : 'Dài'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-[#3A3430] flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleSnapAllTuning}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-[#D97706]/55 bg-[#292016] hover:bg-[#35291B] text-xs font-medium text-[#FDE68A] cursor-pointer min-h-[38px]"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Chỉnh chuẩn nhanh
                  </button>

                  <button
                    type="button"
                    disabled={!allTuned}
                    onClick={handleFinishCraft}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#9A2E20] hover:bg-[#B23525] disabled:opacity-45 disabled:cursor-not-allowed text-xs sm:text-sm font-medium text-[#FBF9F5] cursor-pointer min-h-[42px]"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Diễn tấu
                  </button>
                </div>
              </div>
            )}

            {stage === 'PLAY' && (
              <div className="space-y-4">
                <div className="p-4 rounded-lg border border-[#4D7C5F] bg-[#1C2820] space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#86EFAC]">
                    <CheckCircle2 className="w-4 h-4" />
                    Hoàn tất chế tác
                  </div>
                  <p className="font-serif text-lg font-semibold text-[#FBF9F5]">
                    {spec.name}
                  </p>
                  <p className="text-xs text-[#D6CEBE]">
                    Chạm ống/dây hoặc nhấn phím 1–{spec.parts.length} để chơi.
                  </p>
                </div>

                <BrocadeDivider accentHex={group?.accentHex || '#D97706'} secondaryHex="#FDE68A" />

                <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => initPartsForSpec(spec)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[#44403C] bg-[#24201E] hover:bg-[#2F2A27] text-xs font-medium text-[#E7E0D3] cursor-pointer min-h-[38px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Làm lại
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
