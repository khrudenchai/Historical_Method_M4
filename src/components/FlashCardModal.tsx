import { useState } from 'react';
import { Check, CheckCircle2, ChevronLeft, ChevronRight, RotateCw, X } from 'lucide-react';
import { motion } from 'motion/react';
import { FlashCardItem } from '../types';
import { playClickSound, playCorrectSound } from '../utils/sound';

interface FlashCardModalProps {
  topicId: string;
  topicTitle: string;
  cards: FlashCardItem[];
  masteredIds: string[];
  onToggleMastered: (topicId: string, cardId: string) => void;
  onClose: () => void;
}

export function FlashCardModal({
  topicId,
  topicTitle,
  cards,
  masteredIds,
  onToggleMastered,
  onClose,
}: FlashCardModalProps) {
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const current = cards[index];
  const isCurrentMastered = masteredIds.includes(current.id);
  const masteredCount = cards.filter((c) => masteredIds.includes(c.id)).length;

  const handleFlip = () => {
    playClickSound();
    setIsFlipped((prev) => !prev);
  };

  const handlePrev = () => {
    playClickSound();
    setIsFlipped(false);
    setIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleNext = () => {
    playClickSound();
    setIsFlipped(false);
    setIndex((prev) => (prev + 1) % cards.length);
  };

  const handleToggleMaster = () => {
    if (!isCurrentMastered) {
      playCorrectSound();
    } else {
      playClickSound();
    }
    onToggleMastered(topicId, current.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Flash Card ทบทวนเนื้อหา"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0071E3]">Flash Card - ทบทวนเนื้อหา</p>
            <h3 className="mt-1 font-display text-lg font-bold text-[#1D1D1F]">{topicTitle}</h3>
          </div>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              onClose();
            }}
            aria-label="ปิดหน้าต่าง Flash Card"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition hover:bg-[#E5E5EA]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Status & Mastery Counter */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#1D8348]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span className="tabular-nums">
              จำได้แล้ว {masteredCount} / {cards.length} ใบ
            </span>
          </span>
          <span className="tabular-nums font-medium text-[#1D1D1F]">
            ใบที่ {index + 1} / {cards.length}
          </span>
        </div>

        {/* Mastery Progress Bar */}
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F2F2F7]">
          <div
            className="h-full rounded-full bg-[#34C759] transition-all duration-300"
            style={{ width: `${Math.round((masteredCount / cards.length) * 100)}%` }}
          />
        </div>

        {/* Smooth Realistic Spring 3D Flip Card */}
        <div className="perspective-1000 mt-4">
          <motion.button
            type="button"
            onClick={handleFlip}
            whileTap={{ scale: 0.985 }}
            animate={{
              rotateY: isFlipped ? 180 : 0,
              scale: isFlipped ? [1, 1.03, 1] : [1, 1.03, 1],
            }}
            transition={{
              rotateY: { type: 'spring', stiffness: 260, damping: 24, mass: 0.9 },
              scale: { duration: 0.35, ease: 'easeOut' },
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative block h-64 w-full cursor-pointer text-left focus:outline-none sm:h-72"
          >
            {/* Front Face */}
            <div
              className={`backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border p-6 shadow-md transition-shadow sm:p-8 ${
                isCurrentMastered
                  ? 'border-[#34C759]/50 bg-[#F2FBF5]'
                  : 'border-[#E5E5EA] bg-gradient-to-b from-[#FFFFFF] to-[#F5F5F7]'
              }`}
              style={{ backfaceVisibility: 'hidden' }}
            >
              <div className="flex items-center justify-between text-xs font-medium text-[#0071E3]">
                <span>{current.frontLabel}</span>
                <span className="inline-flex items-center gap-1 text-[#6E6E73]">
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>แตะเพื่อพลิกดูคำอธิบาย</span>
                </span>
              </div>
              <div className="my-auto text-center">
                <div className="font-display text-xl font-bold text-[#1D1D1F] sm:text-2xl">
                  {current.frontTitle}
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-[#6E6E73]">
                <span>ด้านหน้า · หัวข้อสำคัญ</span>
                {isCurrentMastered && (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1D8348]">
                    <Check className="h-3.5 w-3.5" />
                    <span>จำได้แล้ว</span>
                  </span>
                )}
              </div>
            </div>

            {/* Back Face */}
            <div
              className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#0071E3]/40 bg-gradient-to-br from-[#0071E3] to-[#005BB5] p-6 text-white shadow-lg sm:p-8"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              <div className="flex items-center justify-between text-xs font-medium text-white/85">
                <span>{current.frontTitle}</span>
                <span className="inline-flex items-center gap-1">
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>แตะเพื่อพลิกกลับ</span>
                </span>
              </div>
              <div className="my-auto space-y-3">
                <p className="text-base font-medium leading-relaxed sm:text-lg">
                  {current.backContent}
                </p>
                {current.example && (
                  <p className="rounded-xl bg-white/15 px-3.5 py-2 text-xs leading-relaxed text-white/95">
                    ตัวอย่าง: {current.example}
                  </p>
                )}
              </div>
              <div className="flex items-center justify-between text-xs text-white/80">
                <span>ด้านหลัง · สรุปสาระสำคัญ</span>
                {isCurrentMastered && (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#A7F3D0]">
                    <Check className="h-3.5 w-3.5" />
                    <span>จำได้แล้ว</span>
                  </span>
                )}
              </div>
            </div>
          </motion.button>
        </div>

        {/* "จำได้แล้ว / เข้าใจแล้ว" Button */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={handleToggleMaster}
            className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition sm:w-auto sm:min-w-[240px] ${
              isCurrentMastered
                ? 'border-[#34C759] bg-[#34C759] text-white shadow-sm hover:bg-[#2DB84D]'
                : 'border-[#34C759]/50 bg-[#34C759]/10 text-[#1D8348] hover:bg-[#34C759]/20'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{isCurrentMastered ? 'จำได้แล้ว / เข้าใจแล้ว (คลิกเพื่อยกเลิก)' : 'จำได้แล้ว / เข้าใจแล้ว'}</span>
          </button>
        </div>

        {/* Navigation Controls */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F2F2F7] pt-4">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D2D2D7] bg-white px-4 py-2 text-sm font-medium text-[#1D1D1F] transition hover:bg-[#F5F5F7]"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>ก่อนหน้า</span>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {cards.map((c, idx) => {
              const mastered = masteredIds.includes(c.id);
              const active = idx === index;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`ไปยังการ์ดใบที่ ${idx + 1}`}
                  onClick={() => {
                    playClickSound();
                    setIsFlipped(false);
                    setIndex(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all ${
                    active
                      ? mastered
                        ? 'w-6 bg-[#34C759]'
                        : 'w-6 bg-[#0071E3]'
                      : mastered
                      ? 'w-2.5 bg-[#34C759]/60'
                      : 'w-2.5 bg-[#D2D2D7]'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0071E3] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0077ED]"
          >
            <span>ถัดไป</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
