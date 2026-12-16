import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Palette,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { useVisualEffects } from '../contexts/VisualEffectsContext';
import { ETHNIC_GROUPS, ETHNIC_GROUP_MAP } from '../data/ethnicGroups';
import type { EthnicGroupId } from '../types/cultural';
import { audioEngine } from '../utils/audioEngine';
import { BrocadeDivider, EthnicPatternPreview } from './BrocadeVisuals';

interface BrocadeWeaveModalProps {
  open: boolean;
  defaultEthnicId?: EthnicGroupId;
  isMuted: boolean;
  onToggleMute: () => void;
  onRecordPlayActivity?: () => void;
  onClose: () => void;
}

interface ThreadSpool {
  id: string;
  label: string;
  hex: string;
  sourceNote: string;
}

interface LoomRowSpec {
  id: string;
  label: string;
  targetSpoolId: string;
  kind: 'stripe' | 'dash' | 'motif';
  hint: string;
}

interface EthnicWeaveBlueprint {
  ethnicId: EthnicGroupId;
  baseHex: string;
  warpHex: string;
  dyeSummary: string;
  spools: ThreadSpool[];
  rows: LoomRowSpec[];
}

const WEAVE_STORAGE_KEY = 'tqn_woven_brocades_v1';

const ETHNIC_WEAVE_BLUEPRINTS: Record<EthnicGroupId, EthnicWeaveBlueprint> = {
  'xo-dang': {
    ethnicId: 'xo-dang',
    baseHex: '#0D2440',
    warpHex: '#1E4B7A',
    dyeSummary: 'Gam tiêu biểu Xơ Đăng: xanh đậm làm nền, phối sọc đỏ, xanh lá, xanh nước biển cùng đường cong hình sin điểm hoa nhỏ.',
    spools: [
      { id: 'red', label: 'Đỏ rễ cây', hex: '#C82828', sourceNote: 'Nhuộm đỏ từ vỏ và rễ cây rừng' },
      { id: 'green', label: 'Xanh lá rừng', hex: '#2E8B47', sourceNote: 'Sắc xanh lá non vùng Ngọc Linh' },
      { id: 'blue', label: 'Xanh nước biển', hex: '#2585D0', sourceNote: 'Sắc xanh lam tươi dệt đường sóng sin' },
      { id: 'sky', label: 'Xanh sáng nhụy hoa', hex: '#7DD3FC', sourceNote: 'Chỉ sáng điểm nhụy hoa nhỏ tại điểm uốn' }
    ],
    rows: [
      { id: 'r1', label: 'Biên trên: Sọc đỏ', targetSpoolId: 'red', kind: 'stripe', hint: 'Dải sọc ngang màu đỏ mở đầu biên vải Xơ Đăng.' },
      { id: 'r2', label: 'Sọc kế: Xanh lá', targetSpoolId: 'green', kind: 'stripe', hint: 'Đan xen sọc xanh lá đặc trưng của bảng màu Xơ Đăng.' },
      { id: 'r3', label: 'Trung tâm 1: Sóng hình sin', targetSpoolId: 'blue', kind: 'motif', hint: 'Dệt đường cong hình sin màu xanh nước biển.' },
      { id: 'r4', label: 'Trung tâm 2: Hoa nhỏ điểm uốn', targetSpoolId: 'sky', kind: 'motif', hint: 'Cài hoa nhỏ 4 cánh ngay tại các điểm uốn của sóng sin.' },
      { id: 'r5', label: 'Sọc đối xứng: Xanh lá', targetSpoolId: 'green', kind: 'stripe', hint: 'Sọc xanh lá cân xứng nửa dưới tấm vải.' },
      { id: 'r6', label: 'Biên dưới: Sọc đỏ khép', targetSpoolId: 'red', kind: 'stripe', hint: 'Khép biên bằng dải sọc đỏ đều tay.' }
    ]
  },
  'ba-na': {
    ethnicId: 'ba-na',
    baseHex: '#1C1917',
    warpHex: '#3A322C',
    dyeSummary: 'Thổ cẩm Ba Na dùng nền chàm đen chủ đạo kết hợp dải đỏ nâu, vàng đất và ngôi sao mặt trời 8 cánh.',
    spools: [
      { id: 'ochre', label: 'Nâu đỏ vỏ cây', hex: '#B45309', sourceNote: 'Sắc nâu đỏ ấm quen thuộc trên áo lễ Ba Na' },
      { id: 'gold', label: 'Vàng đất mặt trời', hex: '#D97706', sourceNote: 'Tạo tia sáng mặt trời 8 cánh' },
      { id: 'cream', label: 'Trắng ngà sợi bông', hex: '#F7F4EE', sourceNote: 'Làm nổi đường nét sao 8 cánh trên nền chàm' }
    ],
    rows: [
      { id: 'r1', label: 'Biên trên: Dải nâu đỏ', targetSpoolId: 'ochre', kind: 'stripe', hint: 'Đưa sợi nâu đỏ dệt dải viền chắc chắn ở đầu tấm vải.' },
      { id: 'r2', label: 'Chỉ phụ: Trắng ngà đứt đoạn', targetSpoolId: 'cream', kind: 'dash', hint: 'Sợi trắng ngà chạy chỉ đứt gợi ánh sao.' },
      { id: 'r3', label: 'Trung tâm 1: Tia vàng 8 cánh', targetSpoolId: 'gold', kind: 'motif', hint: 'Cài khung tia vàng đất cho họa tiết mặt trời 8 cánh.' },
      { id: 'r4', label: 'Trung tâm 2: Tâm sao trắng', targetSpoolId: 'cream', kind: 'motif', hint: 'Hoàn thiện cánh hoa dương xỉ và tâm sao bằng chỉ trắng.' },
      { id: 'r5', label: 'Chỉ phụ: Trắng ngà đối xứng', targetSpoolId: 'cream', kind: 'dash', hint: 'Chạy đường chỉ trắng ngà đối xứng.' },
      { id: 'r6', label: 'Biên dưới: Dải nâu đỏ khép', targetSpoolId: 'ochre', kind: 'stripe', hint: 'Khép biên vải bằng dải nâu đỏ Ba Na.' }
    ]
  },
  'gie-trieng': {
    ethnicId: 'gie-trieng',
    baseHex: '#3F2E21',
    warpHex: '#5C4634',
    dyeSummary: 'Nền nâu đất Giẻ Triêng phối sọc trắng ngà, hổ phách và họa tiết mai rùa hình thoi lồng nhau.',
    spools: [
      { id: 'cream', label: 'Trắng bông mộc', hex: '#F7F4EE', sourceNote: 'Sợi bông tự nhiên chưa nhuộm' },
      { id: 'ochre', label: 'Vàng hổ phách', hex: '#D97706', sourceNote: 'Chỉ vàng dệt khung mai rùa hình thoi' },
      { id: 'rust', label: 'Nâu gỉ sắt', hex: '#9A6324', sourceNote: 'Nhuộm từ vỏ cây vùng núi Đăk Glei' }
    ],
    rows: [
      { id: 'r1', label: 'Biên trên: Sọc trắng bông', targetSpoolId: 'cream', kind: 'stripe', hint: 'Dệt sọc ngang trắng mộc ở mép trên.' },
      { id: 'r2', label: 'Sọc kế: Nâu gỉ sắt', targetSpoolId: 'rust', kind: 'stripe', hint: 'Đưa thoi chỉ nâu gỉ sắt tạo tầng sọc ngang.' },
      { id: 'r3', label: 'Trung tâm 1: Khung mai rùa', targetSpoolId: 'ochre', kind: 'motif', hint: 'Cài đường hình thoi mai rùa bằng sợi vàng hổ phách.' },
      { id: 'r4', label: 'Trung tâm 2: Nhân mai rùa', targetSpoolId: 'cream', kind: 'motif', hint: 'Lồng nhân hình thoi trắng bên trong mai rùa.' },
      { id: 'r5', label: 'Sọc đối xứng: Nâu gỉ sắt', targetSpoolId: 'rust', kind: 'stripe', hint: 'Sọc nâu gỉ sắt giữ bố cục cân đối.' },
      { id: 'r6', label: 'Biên dưới: Sọc trắng bông', targetSpoolId: 'cream', kind: 'stripe', hint: 'Hoàn tất biên dưới với sọc trắng mộc.' }
    ]
  },
  'brau': {
    ethnicId: 'brau',
    baseHex: '#141210',
    warpHex: '#2B2420',
    dyeSummary: 'Trang phục và thổ cẩm Brâu làng Đăk Mế mang nền đen tuyền phối đỏ thẫm – đỏ tươi cùng đường viền sóng nước đối xứng.',
    spools: [
      { id: 'crimson', label: 'Đỏ thẫm vỏ cây', hex: '#B91C1C', sourceNote: 'Dải đỏ thẫm nền nã phối trên nền đen Brâu' },
      { id: 'bright-red', label: 'Đỏ tươi sóng nước', hex: '#EF4444', sourceNote: 'Sắc đỏ nổi bật dệt đường zích zắc sóng nước' },
      { id: 'cream', label: 'Chỉ trắng viền mảnh', hex: '#F7F4EE', sourceNote: 'Đường chỉ trắng mảnh kẹp giữa sóng đỏ' }
    ],
    rows: [
      { id: 'r1', label: 'Biên trên: Dải đỏ thẫm', targetSpoolId: 'crimson', kind: 'stripe', hint: 'Trên nền đen tuyền, dệt dải đỏ thẫm bản lớn ở biên trên.' },
      { id: 'r2', label: 'Chỉ phụ: Viền đỏ tươi', targetSpoolId: 'bright-red', kind: 'dash', hint: 'Chạy đường chỉ đỏ tươi song song dải đỏ thẫm.' },
      { id: 'r3', label: 'Trung tâm 1: Sóng nước đỏ', targetSpoolId: 'bright-red', kind: 'motif', hint: 'Cài dải sóng nước zích zắc đỏ trên nền đen.' },
      { id: 'r4', label: 'Trung tâm 2: Viền mảnh đối xứng', targetSpoolId: 'cream', kind: 'motif', hint: 'Kẹp sợi trắng mảnh làm sáng rõ nhịp sóng nước Brâu.' },
      { id: 'r5', label: 'Chỉ phụ: Viền đỏ tươi', targetSpoolId: 'bright-red', kind: 'dash', hint: 'Lặp lại đường chỉ đỏ tươi cân đối phía dưới.' },
      { id: 'r6', label: 'Biên dưới: Dải đỏ thẫm khép', targetSpoolId: 'crimson', kind: 'stripe', hint: 'Khép dải thổ cẩm đen phối đỏ của người Brâu.' }
    ]
  },
  'ro-mam': {
    ethnicId: 'ro-mam',
    baseHex: '#F7F3EA',
    warpHex: '#E5DEC9',
    dyeSummary: 'Thổ cẩm Rơ Măm Làng Le nổi bật với sắc trắng bông mộc tự nhiên chủ đạo, chỉ cài các đường viền đen – đỏ mảnh.',
    spools: [
      { id: 'cotton', label: 'Trắng bông mộc', hex: '#FBF9F5', sourceNote: 'Sợi bông trắng tự nhiên không nhuộm màu' },
      { id: 'black', label: 'Đen chàm mảnh', hex: '#1C1917', sourceNote: 'Dải viền đen mảnh chạy dọc mép vải' },
      { id: 'red', label: 'Đỏ viền chỉ nhỏ', hex: '#B91C1C', sourceNote: 'Chỉ đỏ điểm xuyết tinh tế bên viền đen' }
    ],
    rows: [
      { id: 'r1', label: 'Biên trên: Viền đen mảnh', targetSpoolId: 'black', kind: 'stripe', hint: 'Cài một dải đen mảnh ở biên trên để định khung nền trắng.' },
      { id: 'r2', label: 'Đường chỉ: Chỉ đỏ mảnh', targetSpoolId: 'red', kind: 'dash', hint: 'Đưa thoi chỉ đỏ nhỏ chạy sát đường viền đen.' },
      { id: 'r3', label: 'Trung tâm 1: Nền trắng bông mộc', targetSpoolId: 'cotton', kind: 'stripe', hint: 'Dệt rộng thân vải bằng sợi trắng bông mộc tinh khôi.' },
      { id: 'r4', label: 'Trung tâm 2: Thoi nhỏ trên nền trắng', targetSpoolId: 'black', kind: 'motif', hint: 'Điểm thoi nhỏ đen – đỏ thưa thoáng giữa nền vải trắng.' },
      { id: 'r5', label: 'Đường chỉ: Chỉ đỏ mảnh', targetSpoolId: 'red', kind: 'dash', hint: 'Đường chỉ đỏ mảnh đối xứng biên dưới.' },
      { id: 'r6', label: 'Biên dưới: Viền đen mảnh', targetSpoolId: 'black', kind: 'stripe', hint: 'Khép gấu vải trắng Rơ Măm bằng viền đen mảnh.' }
    ]
  },
  'hre': {
    ethnicId: 'hre',
    baseHex: '#141210',
    warpHex: '#2C2623',
    dyeSummary: 'Di sản Quốc gia thổ cẩm Hrê Làng Teng sử dụng bộ ba màu đỏ – đen – trắng cùng họa tiết mắt chim hình thoi.',
    spools: [
      { id: 'crimson', label: 'Đỏ thẫm Làng Teng', hex: '#991B1B', sourceNote: 'Nhuộm đỏ từ vỏ cây rừng bền màu nhiều năm' },
      { id: 'white', label: 'Trắng sợi bông', hex: '#FBF9F5', sourceNote: 'Sợi trắng nổi bật họa tiết mắt chim' },
      { id: 'black', label: 'Đen lá chàm', hex: '#141210', sourceNote: 'Nền đen chàm nhuộm kỹ nhiều lượt phơi sương' }
    ],
    rows: [
      { id: 'r1', label: 'Biên trên: Dải đỏ thẫm', targetSpoolId: 'crimson', kind: 'stripe', hint: 'Mở đầu dải vải Làng Teng bằng sọc đỏ thẫm bản rộng.' },
      { id: 'r2', label: 'Chỉ phụ: Sọc trắng mảnh', targetSpoolId: 'white', kind: 'stripe', hint: 'Tách dải đỏ bằng đường chỉ trắng sắc nét.' },
      { id: 'r3', label: 'Trung tâm 1: Viền mắt chim trắng', targetSpoolId: 'white', kind: 'motif', hint: 'Dệt khung hình thoi mắt chim bằng sợi trắng.' },
      { id: 'r4', label: 'Trung tâm 2: Con ngươi đỏ – đen', targetSpoolId: 'crimson', kind: 'motif', hint: 'Cài nhân mắt chim đỏ thẫm trên nền đen chúc bình an.' },
      { id: 'r5', label: 'Chỉ phụ: Sọc trắng mảnh', targetSpoolId: 'white', kind: 'stripe', hint: 'Đường chỉ trắng đối xứng trước khi khép biên.' },
      { id: 'r6', label: 'Biên dưới: Dải đỏ thẫm', targetSpoolId: 'crimson', kind: 'stripe', hint: 'Khép dải thổ cẩm Làng Teng bằng sọc đỏ.' }
    ]
  },
  'gia-rai': {
    ethnicId: 'gia-rai',
    baseHex: '#1E293B',
    warpHex: '#334155',
    dyeSummary: 'Thổ cẩm Gia Rai kết hợp nền chàm đậm với các dải cam đất, vàng ấm và họa tiết bậc thang kỷ hà, tam giác cân xứng.',
    spools: [
      { id: 'orange', label: 'Cam đất Sê San', hex: '#EA580C', sourceNote: 'Gam cam đất rực rỡ đặc trưng trên khố, váy Gia Rai' },
      { id: 'gold', label: 'Vàng ấm kỷ hà', hex: '#FDE68A', sourceNote: 'Dệt các bậc thang nối tiếp nhau' },
      { id: 'cream', label: 'Trắng ngà tam giác', hex: '#F7F4EE', sourceNote: 'Điểm nhấn tam giác đối xứng hai mép' }
    ],
    rows: [
      { id: 'r1', label: 'Biên trên: Dải cam đất', targetSpoolId: 'orange', kind: 'stripe', hint: 'Dệt dải cam đất ở biên trên làm nổi nền chàm.' },
      { id: 'r2', label: 'Chỉ phụ: Tam giác trắng ngà', targetSpoolId: 'cream', kind: 'dash', hint: 'Cài hàng tam giác nhỏ bằng sợi trắng ngà.' },
      { id: 'r3', label: 'Trung tâm 1: Bậc thang vàng', targetSpoolId: 'gold', kind: 'motif', hint: 'Dệt đường bậc thang kỷ hà vươn lên.' },
      { id: 'r4', label: 'Trung tâm 2: Bậc thang cam đối xứng', targetSpoolId: 'orange', kind: 'motif', hint: 'Khóa đối xứng họa tiết bậc thang bằng sợi cam đất.' },
      { id: 'r5', label: 'Chỉ phụ: Tam giác trắng ngà', targetSpoolId: 'cream', kind: 'dash', hint: 'Chạy hàng tam giác trắng ngà cân đối.' },
      { id: 'r6', label: 'Biên dưới: Dải cam đất', targetSpoolId: 'orange', kind: 'stripe', hint: 'Khép biên vải Gia Rai bằng dải cam đất.' }
    ]
  }
};

export const BrocadeWeaveModal: React.FC<BrocadeWeaveModalProps> = ({
  open,
  defaultEthnicId = 'xo-dang',
  isMuted,
  onToggleMute,
  onRecordPlayActivity,
  onClose
}) => {
  const { isReduced } = useVisualEffects();
  const [selectedEthnicId, setSelectedEthnicId] = useState<EthnicGroupId>(defaultEthnicId);
  const [wovenRows, setWovenRows] = useState<number>(0);
  const [selectedSpoolId, setSelectedSpoolId] = useState<string>('');
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'hint'; text: string } | null>(null);
  const [shuttleSide, setShuttleSide] = useState<'left' | 'right'>('left');
  const [showWeaveInfo, setShowWeaveInfo] = useState(false);

  const [completedEthnics, setCompletedEthnics] = useState<EthnicGroupId[]>(() => {
    try {
      const raw = localStorage.getItem(WEAVE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed as EthnicGroupId[];
      }
    } catch {
      // Ignore storage error
    }
    return [];
  });

  const blueprint = ETHNIC_WEAVE_BLUEPRINTS[selectedEthnicId];
  const group = ETHNIC_GROUP_MAP[selectedEthnicId] || ETHNIC_GROUPS[0];
  const totalRows = blueprint.rows.length;
  const isFinished = wovenRows >= totalRows;
  const currentRow = !isFinished ? blueprint.rows[wovenRows] : null;
  const autoTimersRef = useRef<number[]>([]);

  const clearAutoTimers = useCallback(() => {
    autoTimersRef.current.forEach((id) => window.clearTimeout(id));
    autoTimersRef.current = [];
  }, []);

  const resetForEthnic = useCallback(
    (ethId: EthnicGroupId) => {
      clearAutoTimers();
      const bp = ETHNIC_WEAVE_BLUEPRINTS[ethId];
      setSelectedEthnicId(ethId);
      setWovenRows(0);
      setSelectedSpoolId(bp.spools[0]?.id || '');
      setFeedback(null);
      setShuttleSide('left');
      setShowWeaveInfo(false);
    },
    [clearAutoTimers]
  );

  useEffect(() => {
    if (open) {
      resetForEthnic(defaultEthnicId);
    } else {
      clearAutoTimers();
    }
  }, [open, defaultEthnicId, resetForEthnic, clearAutoTimers]);

  useEffect(() => {
    return () => clearAutoTimers();
  }, [clearAutoTimers]);

  const markEthnicWoven = useCallback(
    (ethId: EthnicGroupId) => {
      setCompletedEthnics((prev) => {
        if (prev.includes(ethId)) return prev;
        const next = [...prev, ethId];
        try {
          localStorage.setItem(WEAVE_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage error
        }
        return next;
      });
      onRecordPlayActivity?.();
    },
    [onRecordPlayActivity]
  );

  const weaveCurrentRow = useCallback(
    (forceCorrectSpool = false) => {
      if (wovenRows >= totalRows) return;
      const row = blueprint.rows[wovenRows];
      if (!row) return;

      const chosenId = forceCorrectSpool ? row.targetSpoolId : selectedSpoolId;
      if (!forceCorrectSpool && chosenId !== row.targetSpoolId) {
        const expectedSpool = blueprint.spools.find((s) => s.id === row.targetSpoolId);
        audioEngine.playIncorrectChime();
        setFeedback({
          kind: 'hint',
          text: `Hàng này cần sợi "${expectedSpool?.label}" để đúng bố cục ${group.name}. ${row.hint}`
        });
        return;
      }

      if (forceCorrectSpool) {
        setSelectedSpoolId(row.targetSpoolId);
      }

      if (!isMuted) {
        audioEngine.playWeaveShuttleSound(wovenRows);
      }

      const nextCount = wovenRows + 1;
      setWovenRows(nextCount);
      setShuttleSide((prev) => (prev === 'left' ? 'right' : 'left'));

      if (nextCount >= totalRows) {
        audioEngine.playUnlockFanfare();
        markEthnicWoven(selectedEthnicId);
        setFeedback({
          kind: 'ok',
          text: `Hoàn thành tấm thổ cẩm ${group.name}! Hoa văn đã được dệt chuẩn theo tư liệu dân tộc.`
        });
      } else {
        const nextRow = blueprint.rows[nextCount];
        setFeedback({
          kind: 'ok',
          text: `Đã đưa thoi dệt xong "${row.label}". Tiếp theo: ${nextRow.label}.`
        });
      }
    },
    [
      wovenRows,
      totalRows,
      blueprint,
      selectedSpoolId,
      group.name,
      isMuted,
      markEthnicWoven,
      selectedEthnicId
    ]
  );

  // Keyboard shortcuts: Esc to close, Space/Enter to pass shuttle when focused on modal
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        clearAutoTimers();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, clearAutoTimers, onClose]);

  if (!open) return null;

  const selectedSpool = blueprint.spools.find((s) => s.id === selectedSpoolId) || blueprint.spools[0];

  const handleGuidedPass = () => {
    weaveCurrentRow(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex flex-col overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brocade-weave-title"
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-30 bg-[#14110F]/95 border-b border-[#D97706]/35 px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Palette className="w-4 h-4 text-[#F59E0B] shrink-0" />
          <h2
            id="brocade-weave-title"
            className="font-serif text-sm sm:text-base font-semibold text-[#FDE68A] truncate"
          >
            Khung Cửi Dệt Thổ Cẩm 2D · 7 Dân Tộc Tây Quảng Ngãi
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden md:inline font-mono text-xs text-[#D6CEBE] tabular-nums">
            Đã dệt {completedEthnics.length}/{ETHNIC_GROUPS.length} mẫu dân tộc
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
              clearAutoTimers();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#D97706]/45 bg-[#241E1A] hover:bg-[#322923] text-xs font-medium text-[#FBF9F5] cursor-pointer whitespace-nowrap min-h-[36px]"
          >
            <X className="w-4 h-4" />
            Đóng khung cửi (Esc)
          </button>
        </div>
      </div>

      {/* 7 Ethnic Pattern Selector Bar */}
      <div className="bg-[#191512] border-b border-[#3A3430] px-4 sm:px-6 py-2.5">
        <div className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto">
          {ETHNIC_GROUPS.map((eth) => {
            const active = eth.id === selectedEthnicId;
            const done = completedEthnics.includes(eth.id);
            return (
              <button
                key={eth.id}
                type="button"
                onClick={() => resetForEthnic(eth.id)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer min-h-[36px] border transition-colors ${
                  active
                    ? 'border-[#F59E0B] bg-[#312416] text-[#FDE68A]'
                    : 'border-[#3A3430] bg-[#1C1917] text-[#D6CEBE] hover:text-[#FBF9F5]'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0 border border-white/30"
                  style={{ backgroundColor: eth.accentHex }}
                  aria-hidden="true"
                />
                <span>{eth.name}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#86EFAC] shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2D Backstrap Loom Workspace */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: 2D Loom Canvas */}
          <div className="lg:col-span-7 rounded-xl border border-[#D97706]/35 bg-[#181412] p-5 space-y-4 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
                  Dân tộc {group.name} · {group.patternName}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FBF9F5]">
                  Khung cửi lưng dệt vải truyền thống
                </h3>
              </div>

              <span className="font-mono text-xs text-[#FDE68A] tabular-nums">
                Tiến độ dệt: {wovenRows}/{totalRows} hàng
              </span>
            </div>

            {/* Interactive 2D Backstrap Loom SVG */}
            <div className="relative rounded-xl border border-[#3A3430] bg-[#120F0D] p-3 sm:p-4 overflow-hidden">
              <svg
                viewBox="0 0 520 310"
                className="w-full h-auto block"
                role="img"
                aria-label={`Khung cửi 2D dệt thổ cẩm ${group.name}`}
              >
                <rect width="520" height="310" fill="#120F0D" />

                {/* Top & Bottom Wooden Loom Beams */}
                <rect x="34" y="18" width="452" height="14" rx="4" fill="#6F4E37" stroke="#A17954" strokeWidth="1.5" />
                <rect x="34" y="278" width="452" height="14" rx="4" fill="#6F4E37" stroke="#A17954" strokeWidth="1.5" />

                {/* Vertical Warp Threads (Sợi dọc) */}
                {Array.from({ length: 28 }).map((_, i) => {
                  const wx = 66 + i * 14.2;
                  return (
                    <line
                      key={wx}
                      x1={wx}
                      y1="32"
                      x2={wx}
                      y2="278"
                      stroke={blueprint.warpHex}
                      strokeWidth="1.4"
                      strokeOpacity="0.6"
                    />
                  );
                })}

                {/* Cloth Base Area Woven So Far (Grows from top to bottom cleanly row by row) */}
                {wovenRows > 0 && (
                  <rect
                    x="56"
                    y="40"
                    width="408"
                    height={Math.min(226, wovenRows * 36 + 10)}
                    fill={blueprint.baseHex}
                    stroke="#D97706"
                    strokeOpacity="0.35"
                    strokeWidth="1"
                  />
                )}

                {/* Render Each Woven Row Authentically */}
                {blueprint.rows.slice(0, wovenRows).map((row, rIdx) => {
                  const spool = blueprint.spools.find((s) => s.id === row.targetSpoolId);
                  const hex = spool?.hex || '#F59E0B';
                  const yTop = 44 + rIdx * 36;
                  const yMid = yTop + 16;

                  return (
                    <g key={row.id}>
                      {row.kind === 'stripe' && (
                        <rect x="56" y={yMid - 5} width="408" height="10" fill={hex} />
                      )}

                      {row.kind === 'dash' && (
                        <line
                          x1="56"
                          y1={yMid}
                          x2="464"
                          y2={yMid}
                          stroke={hex}
                          strokeWidth="4"
                          strokeDasharray="10 6"
                        />
                      )}

                      {row.kind === 'motif' && selectedEthnicId === 'xo-dang' && (
                        <g>
                          {rIdx === 2 ? (
                            [60, 140, 220, 300, 380].map((sx) => (
                              <path
                                key={sx}
                                d={`M ${sx},${yMid + 10} C ${sx + 18},${yMid - 14} ${sx + 26},${yMid - 14} ${sx + 40},${yMid + 10} C ${sx + 54},${yMid + 34} ${sx + 66},${yMid + 34} ${sx + 80},${yMid + 10}`}
                                fill="none"
                                stroke={hex}
                                strokeWidth="3.5"
                              />
                            ))
                          ) : (
                            [100, 140, 180, 220, 260, 300, 340, 380, 420].map((fx) => (
                              <g key={fx} transform={`translate(${fx}, ${yMid - 4})`}>
                                <circle r="4.5" fill={hex} />
                                <circle r="1.8" fill="#C82828" />
                              </g>
                            ))
                          )}
                        </g>
                      )}

                      {row.kind === 'motif' && selectedEthnicId === 'ba-na' && (
                        <g>
                          {[100, 180, 260, 340, 420].map((cx) => (
                            <g key={cx} transform={`translate(${cx}, ${yMid})`}>
                              {[0, 45, 90, 135].map((deg) => (
                                <line
                                  key={deg}
                                  x1="-12"
                                  y1="0"
                                  x2="12"
                                  y2="0"
                                  stroke={hex}
                                  strokeWidth="2"
                                  transform={`rotate(${deg})`}
                                />
                              ))}
                              <circle r="3.5" fill="#B45309" />
                            </g>
                          ))}
                        </g>
                      )}

                      {row.kind === 'motif' && selectedEthnicId === 'gie-trieng' && (
                        <g>
                          {[80, 140, 200, 260, 320, 380, 440].map((cx) => (
                            <polygon
                              key={cx}
                              points={`${cx},${yMid - 11} ${cx + 14},${yMid} ${cx},${yMid + 11} ${cx - 14},${yMid}`}
                              fill={rIdx === 3 ? hex : 'none'}
                              stroke={hex}
                              strokeWidth="2"
                            />
                          ))}
                        </g>
                      )}

                      {row.kind === 'motif' && selectedEthnicId === 'brau' && (
                        <g>
                          {[60, 120, 180, 240, 300, 360, 420].map((sx) => (
                            <polyline
                              key={sx}
                              points={`${sx},${yMid + 9} ${sx + 15},${yMid - 9} ${sx + 30},${yMid + 9} ${sx + 45},${yMid - 9} ${sx + 60},${yMid + 9}`}
                              fill="none"
                              stroke={hex}
                              strokeWidth={rIdx === 2 ? '3.5' : '1.4'}
                            />
                          ))}
                        </g>
                      )}

                      {row.kind === 'motif' && selectedEthnicId === 'ro-mam' && (
                        <g>
                          {[95, 165, 235, 305, 375, 435].map((cx) => (
                            <g key={cx} transform={`translate(${cx}, ${yMid})`}>
                              <polygon points="0,-7 7,0 0,7 -7,0" fill="#FFFFFF" stroke="#1C1917" strokeWidth="1.6" />
                              <circle r="2" fill="#B91C1C" />
                            </g>
                          ))}
                        </g>
                      )}

                      {row.kind === 'motif' && selectedEthnicId === 'hre' && (
                        <g>
                          {[86, 146, 206, 266, 326, 386, 442].map((cx) => (
                            <g key={cx} transform={`translate(${cx}, ${yMid})`}>
                              <polygon
                                points="0,-11 13,0 0,11 -13,0"
                                fill={rIdx === 3 ? '#991B1B' : 'none'}
                                stroke={hex}
                                strokeWidth="2"
                              />
                              {rIdx === 3 && <circle r="2.2" fill="#FBF9F5" />}
                            </g>
                          ))}
                        </g>
                      )}

                      {row.kind === 'motif' && selectedEthnicId === 'gia-rai' && (
                        <g>
                          {[60, 140, 220, 300, 380].map((sx) => (
                            <polyline
                              key={sx}
                              points={`${sx},${yMid + 10} ${sx + 16},${yMid + 10} ${sx + 16},${yMid} ${sx + 34},${yMid} ${sx + 34},${yMid - 10} ${sx + 52},${yMid - 10}`}
                              fill="none"
                              stroke={hex}
                              strokeWidth="2.8"
                            />
                          ))}
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Active Heddle / Beater Bar & Animated Wooden Shuttle */}
                {!isFinished && (
                  <g>
                    <line
                      x1="44"
                      y1={60 + wovenRows * 36}
                      x2="476"
                      y2={60 + wovenRows * 36}
                      stroke="#F59E0B"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      strokeOpacity="0.85"
                    />
                    {/* Interactive Wooden Shuttle */}
                    <g
                      onClick={() => weaveCurrentRow(false)}
                      className="cursor-pointer"
                      style={{
                        transform: `translate(${shuttleSide === 'left' ? 54 : 408}px, ${50 + wovenRows * 36}px)`,
                        transition: isReduced ? 'none' : 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)'
                      }}
                    >
                      <polygon
                        points="0,10 14,2 44,2 58,10 44,18 14,18"
                        fill="#8C5A2B"
                        stroke="#FDE68A"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="18"
                        y="6"
                        width="22"
                        height="8"
                        rx="3"
                        fill={selectedSpool?.hex || '#F59E0B'}
                      />
                    </g>
                  </g>
                )}
              </svg>
            </div>

            {/* Official Museum Pattern Reference Strip for Comparison */}
            <div className="space-y-1.5 pt-1">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#A8A29E]">
                Tư liệu hoa văn tham chiếu · {group.name}
              </p>
              <EthnicPatternPreview group={group} compact />
            </div>
          </div>

          {/* Right Column: Concise Thread Selection & Loom Controls */}
          <div className="lg:col-span-5 rounded-xl border border-[#3A3430] bg-[#1C1917] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                Thổ cẩm {group.name}
              </p>
              <button
                type="button"
                onClick={() => setShowWeaveInfo((prev) => !prev)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#FDE68A] hover:underline cursor-pointer"
              >
                {showWeaveInfo ? 'Thu gọn' : 'Tìm hiểu thêm'}
                {showWeaveInfo ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {showWeaveInfo && (
              <p className="text-xs text-[#D6CEBE] p-3 rounded-lg border border-[#3A3430] bg-[#161311] leading-relaxed animate-scene-enter">
                {blueprint.dyeSummary}
              </p>
            )}

            {!isFinished && currentRow ? (
              <div className="space-y-4">
                <div className="p-3.5 rounded-lg border border-[#D97706]/45 bg-[#241D16] space-y-1">
                  <p className="font-mono text-[11px] text-[#F59E0B]">
                    HÀNG {wovenRows + 1}/{totalRows}
                  </p>
                  <p className="font-serif text-base font-semibold text-[#FBF9F5]">
                    {currentRow.label}
                  </p>
                </div>

                {/* Thread Spool Picker */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#FDE68A]">Chọn sợi chỉ:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {blueprint.spools.map((spool) => {
                      const active = spool.id === selectedSpoolId;
                      return (
                        <button
                          key={spool.id}
                          type="button"
                          onClick={() => {
                            setSelectedSpoolId(spool.id);
                            setFeedback(null);
                          }}
                          className={`text-left p-2.5 rounded-lg border transition-colors cursor-pointer flex items-center gap-2.5 ${
                            active
                              ? 'border-[#F59E0B] bg-[#2D2318] text-[#FDE68A]'
                              : 'border-[#3A3430] bg-[#161311] hover:border-[#D97706]/50 text-[#E7E0D3]'
                          }`}
                        >
                          <span
                            className="w-5 h-5 rounded border border-white/30 shrink-0"
                            style={{ backgroundColor: spool.hex }}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold truncate">{spool.label}</p>
                            <p className="text-[10px] text-[#A8A29E] truncate">{spool.sourceNote}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {feedback && (
                  <div
                    className={`p-3 rounded-lg border text-xs leading-relaxed ${
                      feedback.kind === 'ok'
                        ? 'border-[#4D7C5F] bg-[#1C2720] text-[#86EFAC]'
                        : 'border-[#D97706] bg-[#2B1F14] text-[#FDE68A]'
                    }`}
                  >
                    {feedback.text}
                  </div>
                )}

                {/* Shuttle Pass Actions */}
                <div className="pt-1 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => weaveCurrentRow(false)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-xs sm:text-sm font-medium text-[#FBF9F5] cursor-pointer min-h-[44px] btn-glow-primary"
                  >
                    Đưa thoi dệt hàng {wovenRows + 1}
                  </button>

                  <button
                    type="button"
                    onClick={handleGuidedPass}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-md border border-[#D97706]/55 bg-[#292016] hover:bg-[#35291B] text-xs font-medium text-[#FDE68A] cursor-pointer min-h-[44px]"
                    title="Chọn nhanh đúng sợi chỉ và dệt tiếp hàng này"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Dệt chuẩn
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-lg border border-[#4D7C5F] bg-[#1C2820] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#86EFAC]">
                    <CheckCircle2 className="w-4 h-4" />
                    Hoàn thiện tấm thổ cẩm
                  </div>
                  <p className="font-serif text-lg font-semibold text-[#FBF9F5]">
                    Bạn đã dệt xong hoa văn {group.name}
                  </p>
                  <p className="text-xs text-[#D6CEBE] leading-relaxed">
                    {group.patternMeaning}
                  </p>
                </div>

                <BrocadeDivider accentHex={group.accentHex} secondaryHex="#FDE68A" />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => resetForEthnic(selectedEthnicId)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[#44403C] bg-[#24201E] hover:bg-[#2F2A27] text-xs font-medium text-[#E7E0D3] cursor-pointer min-h-[40px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Dệt lại mẫu này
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
