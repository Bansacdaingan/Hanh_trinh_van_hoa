import React, { useEffect } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Flame,
  Keyboard,
  Music,
  Play,
  X
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  GAME_QUESTIONS,
  QUESTION_TIERS,
  TIERED_QUIZ_QUESTIONS
} from '../data/gameData';
import { ETHNIC_GROUPS } from '../data/ethnicGroups';
import { LOCALITIES } from '../data/localities';
import { BrocadeDivider } from './BrocadeVisuals';

interface GameGuideModalProps {
  open: boolean;
  onClose: () => void;
  onStartJourney?: () => void;
}

export const GameGuideModal: React.FC<GameGuideModalProps> = ({
  open,
  onClose,
  onStartJourney
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/82 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-guide-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative rounded-xl border border-[#D97706]/50 bg-[#171310] max-w-4xl w-full max-h-[90vh] overflow-hidden text-[#FBF9F5] shadow-2xl animate-scene-enter flex flex-col">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 14%, rgba(217, 119, 6, 0.16) 0%, rgba(23, 19, 16, 0.96) 62%, #110F0D 100%)'
          }}
        />

        <div className="relative z-10 overflow-y-auto flex-1">
          <div className="sticky top-0 z-20 bg-[#171310]/94 backdrop-blur-md border-b border-[#D97706]/30 px-5 py-3.5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F59E0B]">
                {LOCALITIES.length} Chương · {ETHNIC_GROUPS.length} Dân tộc ·{' '}
                {GAME_QUESTIONS.length} Câu hỏi
              </p>
              <h2
                id="game-guide-modal-title"
                className="font-serif text-lg sm:text-xl font-semibold text-[#FDE68A]"
              >
                Hướng dẫn chơi · Hành trình Tây Quảng Ngãi
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded border border-[#D97706]/35 bg-[#1C1917]/80 hover:bg-[#29231E] text-[#E7E0D3] cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0"
              aria-label="Đóng hướng dẫn chơi"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <BrocadeDivider accentHex="#D97706" secondaryHex="#FDE68A" />

          <div className="p-5 sm:p-6 space-y-6">
            {/* Step-by-step Journey */}
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-serif font-semibold text-[#FDE68A]">
                <Compass className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <h3>01. Cách tham gia hành trình 7 chương</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-lg border border-[#3A3430] bg-[#201C19] space-y-1.5">
                  <p className="font-mono text-xs text-[#F59E0B]">BƯỚC 1 · CHỌN VÙNG</p>
                  <p className="font-serif text-base font-semibold text-[#FBF9F5]">
                    Chọn chương trên Bản đồ 2.5D
                  </p>
                  <p className="text-xs sm:text-sm text-[#D6CEBE] leading-relaxed">
                    Nhấp vào một điểm di sản trên Bản đồ 2.5D hoặc chuyển sang chế độ 7 thẻ. Các chương chưa mở khóa vẫn có thể xem trước tư liệu.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-[#3A3430] bg-[#201C19] space-y-1.5">
                  <p className="font-mono text-xs text-[#F59E0B]">BƯỚC 2 · ĐỌC TƯ LIỆU</p>
                  <p className="font-serif text-base font-semibold text-[#FBF9F5]">
                    Khám phá bối cảnh bản địa
                  </p>
                  <p className="text-xs sm:text-sm text-[#D6CEBE] leading-relaxed">
                    Xem nhanh ảnh thực địa, thông tin dân tộc và nét văn hóa đặc trưng trước khi vào phần trả lời câu hỏi của từng vùng.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-[#3A3430] bg-[#201C19] space-y-1.5">
                  <p className="font-mono text-xs text-[#F59E0B]">BƯỚC 3 · TÍCH ĐIỂM & MỞ KHÓA</p>
                  <p className="font-serif text-base font-semibold text-[#FBF9F5]">
                    Chinh phục câu hỏi & giữ tiến độ
                  </p>
                  <p className="text-xs sm:text-sm text-[#D6CEBE] leading-relaxed">
                    Hoàn tất chương hiện tại để mở khóa chặng kế tiếp. Nếu quay lại bản đồ giữa chừng, hệ thống tự giữ lại câu đang chơi dở.
                  </p>
                </div>
              </div>
            </section>

            {/* 3 Difficulty Tiers */}
            <section className="pt-4 border-t border-[#D97706]/20 space-y-3">
              <div className="flex items-center gap-2 text-sm font-serif font-semibold text-[#FDE68A]">
                <Award className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <h3>02. Ba bậc câu hỏi & cách tính điểm</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {QUESTION_TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    className="p-4 rounded-lg border border-[#3A3430] bg-[#201C19] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums">
                      <span style={{ color: tier.accentHex }}>{tier.levelLabel}</span>
                      <span className="text-[#FDE68A]">+{tier.pointsPerQuestion}đ / câu</span>
                    </div>
                    <p className="font-serif text-base font-semibold text-[#FBF9F5]">
                      {tier.name}
                    </p>
                    <p className="text-xs text-[#D6CEBE] leading-relaxed">
                      {tier.description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-[#D6CEBE] leading-relaxed">
                Tổng điểm tích lũy gồm điểm cao nhất ở từng chương, kỷ lục Thi nhanh liên vùng và điểm Múa Xoang 2D. Hoàn thành các mốc để mở khóa đủ{' '}
                <span className="text-[#FDE68A] font-medium tabular-nums">
                  {ACHIEVEMENTS.length} huy hiệu thành tích
                </span>
                .
              </p>
            </section>

            {/* Extra Modes */}
            <section className="pt-4 border-t border-[#D97706]/20 space-y-3">
              <div className="flex items-center gap-2 text-sm font-serif font-semibold text-[#FDE68A]">
                <BookOpen className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <h3>03. Các chế độ khám phá & thư viện tương tác</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm text-[#D6CEBE]">
                <div className="p-4 rounded-lg border border-[#3A3430] bg-[#201C19] space-y-1">
                  <p className="font-serif text-base font-semibold text-[#FBF9F5] flex items-center gap-2">
                    <Play className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                    Thi nhanh {TIERED_QUIZ_QUESTIONS.length} câu liên vùng
                  </p>
                  <p className="leading-relaxed">
                    Chọn thử sức theo từng cấp bậc riêng lẻ hoặc thi trọn bộ {TIERED_QUIZ_QUESTIONS.length} câu tổng hợp xuyên suốt văn hóa 7 dân tộc Tây Quảng Ngãi.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-[#3A3430] bg-[#201C19] space-y-1">
                  <p className="font-serif text-base font-semibold text-[#FBF9F5] flex items-center gap-2">
                    <Music className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                    Nhạc cụ, Dân ca & Sách Sử Thi 2D
                  </p>
                  <p className="leading-relaxed">
                    Mở kho tư liệu nghe nhìn để nghe mô phỏng âm thanh nhạc cụ, làn điệu dân ca song ngữ và lật trang Sách Sử Thi 2D bất kỳ lúc nào.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-[#3A3430] bg-[#201C19] space-y-1 sm:col-span-2">
                  <p className="font-serif text-base font-semibold text-[#FBF9F5] flex items-center gap-2">
                    <Flame className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                    Vinh danh 7 chim & Múa Xoang 2D (Mở khóa sau 7/7 chương)
                  </p>
                  <p className="leading-relaxed">
                    Khi chinh phục trọn vẹn {LOCALITIES.length}/{LOCALITIES.length} chương, bạn sẽ mở khóa nghi lễ Vinh danh 7 chim và trò chơi Múa Xoang 2D bên bếp lửa cùng trang phục 7 dân tộc.
                  </p>
                </div>
              </div>
            </section>

            {/* Controls & Shortcuts */}
            <section className="pt-4 border-t border-[#D97706]/20 space-y-3">
              <div className="flex items-center gap-2 text-sm font-serif font-semibold text-[#FDE68A]">
                <Keyboard className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <h3>04. Thao tác & phím tắt nhanh</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#E7E0D3]">
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-[#3A3430] bg-[#201C19]">
                  <span>Chọn đáp án A, B, C, D</span>
                  <span className="font-mono text-xs text-[#FDE68A] whitespace-nowrap">
                    A–D / 1–4
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-[#3A3430] bg-[#201C19]">
                  <span>Chuyển sang câu hoặc chặng tiếp theo</span>
                  <span className="font-mono text-xs text-[#FDE68A] whitespace-nowrap">
                    Enter
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-[#3A3430] bg-[#201C19]">
                  <span>Quay lại Bản đồ Khám phá / Đóng bảng</span>
                  <span className="font-mono text-xs text-[#FDE68A] whitespace-nowrap">
                    Esc
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-[#3A3430] bg-[#201C19]">
                  <span>Bật/tắt âm thanh hoặc giảm hiệu ứng 2.5D</span>
                  <span className="font-mono text-xs text-[#FDE68A] whitespace-nowrap">
                    Thanh công cụ trên cùng
                  </span>
                </div>
              </div>
            </section>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-[#3A3430] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-md border border-[#44403C] hover:bg-[#292524] text-xs sm:text-sm font-medium text-[#E7E0D3] cursor-pointer min-h-[42px] whitespace-nowrap shrink-0"
              >
                Đóng
              </button>
              {onStartJourney && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartJourney();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-[#9A2E20] hover:bg-[#B23525] border border-[#F59E0B]/40 text-xs sm:text-sm font-semibold text-[#FBF9F5] cursor-pointer min-h-[42px] whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5" />
                  Bắt đầu khám phá ngay
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
