import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookCheck,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Layers,
  Lock,
  Play,
  Square,
  Target,
  Volume2,
  XCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckpointActivity, ContentBlock, QuizResultRecord, TopicModule } from '../types';
import {
  playClickSound,
  playCorrectSound,
  playWrongSound,
  speakThai,
  stopSpeaking,
} from '../utils/sound';
import { HistoricalDiagram } from './HistoricalIllustrations';

interface LessonPlayerViewProps {
  topic: TopicModule;
  quizRecord?: QuizResultRecord;
  isQuizUnlocked: boolean;
  onReachFinalStep: (topicId: string) => void;
  onOpenFlashCards: () => void;
  onStartQuiz: () => void;
  onBackToHub: () => void;
  onTriggerConfetti: () => void;
}

export function LessonPlayerView({
  topic,
  quizRecord,
  isQuizUnlocked,
  onReachFinalStep,
  onOpenFlashCards,
  onStartQuiz,
  onBackToHub,
  onTriggerConfetti,
}: LessonPlayerViewProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [showObjectives, setShowObjectives] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentStep = topic.steps[stepIdx];
  const isLastStep = stepIdx === topic.steps.length - 1;

  useEffect(() => {
    stopSpeaking();
    setIsSpeaking(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stepIdx, topic.id]);

  useEffect(() => {
    if (isLastStep) {
      onReachFinalStep(topic.id);
    }
  }, [isLastStep, topic.id, onReachFinalStep]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleToggleAudio = () => {
    playClickSound();
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const ok = speakThai(
      `${currentStep.title}. ${currentStep.audioText}`,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
    if (!ok) {
      setIsSpeaking(false);
    }
  };

  return (
    <main className="safe-bottom-pad mx-auto max-w-4xl px-5 pt-5 sm:px-8 sm:pt-7">
      {/* Top Breadcrumb + Step Progress */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            playClickSound();
            stopSpeaking();
            onBackToHub();
          }}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#D2D2D7] bg-white px-3.5 py-2 text-xs font-medium text-[#1D1D1F] transition hover:bg-[#F5F5F7]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>กลับหน้าสาขาบทเรียน</span>
        </button>

        <div className="tabular-nums text-xs font-semibold text-[#6E6E73]">
          {topic.branchNumber} · ขั้นตอนที่ {stepIdx + 1} จาก {topic.steps.length}
        </div>
      </div>

      {/* Topic Header & K-P-A Learning Objectives */}
      <section className="rounded-3xl border border-[#E5E5EA] bg-white p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="text-xs font-semibold text-[#0071E3]">{topic.branchNumber}</div>
            <h1 className="mt-1 font-display text-xl font-bold text-[#1D1D1F] sm:text-2xl">
              {topic.title}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              playClickSound();
              setShowObjectives((prev) => !prev);
            }}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-[#F5F5F7] px-3.5 py-2 text-xs font-semibold text-[#1D1D1F] transition hover:bg-[#E5E5EA]"
          >
            <Target className="h-4 w-4 text-[#0071E3]" />
            <span>จุดประสงค์ K-P-A</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${showObjectives ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {/* Stepper Bar */}
        <div className="mt-5 flex gap-1.5">
          {topic.steps.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`ไปยังขั้นตอนที่ ${idx + 1}`}
              onClick={() => {
                playClickSound();
                setStepIdx(idx);
              }}
              className={`h-2 flex-1 rounded-full transition-all ${
                idx <= stepIdx ? 'bg-[#0071E3]' : 'bg-[#E5E5EA]'
              }`}
            />
          ))}
        </div>

        {showObjectives && (
          <div className="mt-5 grid gap-3 rounded-2xl bg-[#F5F5F7] p-4 text-xs sm:grid-cols-3">
            <div>
              <div className="font-semibold text-[#0071E3]">K · ด้านความรู้</div>
              <p className="mt-1 leading-relaxed text-[#424245]">{topic.objectives.knowledge}</p>
            </div>
            <div>
              <div className="font-semibold text-[#0071E3]">P · ด้านทักษะ/กระบวนการ</div>
              <p className="mt-1 leading-relaxed text-[#424245]">{topic.objectives.process}</p>
            </div>
            <div>
              <div className="font-semibold text-[#0071E3]">A · ด้านคุณลักษณะ/เจตคติ</div>
              <p className="mt-1 leading-relaxed text-[#424245]">{topic.objectives.attitude}</p>
            </div>
          </div>
        )}
      </section>

      {/* Active Step Content */}
      <AnimatePresence mode="wait">
        <motion.section
          key={currentStep.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 space-y-5"
        >
          {/* Step Title + Listen Button */}
          <div className="rounded-3xl border border-[#E5E5EA] bg-white p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="text-xs font-semibold text-[#0071E3]">
                  ขั้นตอนที่ {currentStep.stepNumber}
                </div>
                <h2 className="mt-1 font-display text-lg font-bold text-[#1D1D1F] sm:text-xl">
                  {currentStep.title}
                </h2>
                <p className="mt-1 text-sm text-[#6E6E73]">{currentStep.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={handleToggleAudio}
                className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition whitespace-nowrap ${
                  isSpeaking
                    ? 'bg-[#1D1D1F] text-white'
                    : 'border border-[#D2D2D7] bg-[#FBFBFD] text-[#1D1D1F] hover:bg-[#F5F5F7]'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-current" />
                    <span>หยุดฟังเสียง</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4 text-[#0071E3]" />
                    <span>ฟังเสียงบรรยาย</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {currentStep.blocks.map((block, bIdx) => (
                <ContentBlockRenderer key={`${currentStep.id}-b-${bIdx}`} block={block} />
              ))}
            </div>
          </div>

          {/* Formative Checkpoint */}
          {currentStep.checkpoint && (
            <CheckpointCard
              key={currentStep.checkpoint.id}
              checkpoint={currentStep.checkpoint}
              onCorrect={onTriggerConfetti}
            />
          )}

          {/* Step Navigation & Final Action Bar */}
          <div className="rounded-3xl border border-[#E5E5EA] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => {
                  playClickSound();
                  setStepIdx((prev) => Math.max(0, prev - 1));
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D2D2D7] bg-white px-4 py-2 text-sm font-medium text-[#1D1D1F] transition hover:bg-[#F5F5F7] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>ย้อนกลับขั้นตอนก่อนหน้า</span>
              </button>

              {!isLastStep ? (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setStepIdx((prev) => Math.min(topic.steps.length - 1, prev + 1));
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0071E3] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0077ED]"
                >
                  <span>ไปขั้นตอนถัดไป</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound();
                      onOpenFlashCards();
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#0071E3] bg-white px-4 py-2.5 text-sm font-semibold text-[#0071E3] transition hover:bg-[#0071E3]/5"
                  >
                    <Layers className="h-4 w-4" />
                    <span>Flash Card - ทบทวนเนื้อหา</span>
                  </button>

                  {isQuizUnlocked ? (
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound();
                        stopSpeaking();
                        onStartQuiz();
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0071E3] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0077ED]"
                    >
                      <BookCheck className="h-4 w-4" />
                      <span>ทำแบบทดสอบเก็บคะแนน (10 ข้อ · 5 ตัวเลือก)</span>
                    </button>
                  ) : (
                    <div className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F5F5F7] px-4 py-2 text-xs font-medium text-[#6E6E73]">
                      <Lock className="h-4 w-4" />
                      <span>
                        {quizRecord
                          ? 'สอบรอบนี้แล้ว · กดเข้าเรียนหัวข้อนี้ใหม่เพื่อปลดล็อก'
                          : 'เรียนให้ครบทุกขั้นตอนก่อนทำแบบทดสอบ'}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.section>
      </AnimatePresence>
    </main>
  );
}

// =========================================================================
// Sub-renderers for Content Blocks (Prose, Accordion, Tabs, Carousel, Diagram)
// =========================================================================

function ContentBlockRenderer({ block }: { block: ContentBlock }) {
  if (block.type === 'prose') {
    return (
      <div className="space-y-3">
        {block.title && (
          <h3 className="font-display text-base font-semibold text-[#1D1D1F]">{block.title}</h3>
        )}
        {block.paragraphs.map((p, i) => (
          <p key={i} className="text-sm leading-relaxed text-[#3A3A3C] sm:text-base">
            {p}
          </p>
        ))}
        {block.callout && (
          <div className="rounded-2xl bg-[#F5F5F7] p-4">
            <div className="text-xs font-semibold text-[#0071E3]">{block.callout.label}</div>
            <p className="mt-1 text-sm leading-relaxed text-[#1D1D1F]">{block.callout.text}</p>
          </div>
        )}
      </div>
    );
  }

  if (block.type === 'diagram') {
    return (
      <div className="space-y-2">
        <HistoricalDiagram diagramId={block.diagramId} />
        <p className="text-center text-xs text-[#6E6E73]">{block.caption}</p>
      </div>
    );
  }

  if (block.type === 'accordion') {
    return <AccordionBlock heading={block.heading} instruction={block.instruction} items={block.items} />;
  }

  if (block.type === 'tabs') {
    return <TabsBlock heading={block.heading} tabs={block.tabs} />;
  }

  if (block.type === 'carousel') {
    return <CarouselBlock heading={block.heading} cards={block.cards} />;
  }

  return null;
}

function AccordionBlock({
  heading,
  instruction,
  items,
}: {
  heading: string;
  instruction?: string;
  items: { id: string; title: string; summary?: string; body: string }[];
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      <div>
        <h3 className="font-display text-base font-semibold text-[#1D1D1F]">{heading}</h3>
        {instruction && <p className="text-xs text-[#6E6E73]">{instruction}</p>}
      </div>
      <div className="divide-y divide-[#E5E5EA] overflow-hidden rounded-2xl border border-[#E5E5EA] bg-[#FBFBFD]">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setOpenId(isOpen ? null : item.id);
                }}
                aria-expanded={isOpen}
                className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-[#F5F5F7]"
              >
                <div>
                  <div className="text-sm font-semibold text-[#1D1D1F]">{item.title}</div>
                  {item.summary && <div className="mt-0.5 text-xs text-[#6E6E73]">{item.summary}</div>}
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#6E6E73] transition-transform ${
                    isOpen ? 'rotate-180 text-[#0071E3]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#F2F2F7] bg-white px-4 py-3.5 text-sm leading-relaxed text-[#424245]">
                  {item.body}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TabsBlock({
  heading,
  tabs,
}: {
  heading: string;
  tabs: { id: string; label: string; title: string; body: string; highlights?: string[] }[];
}) {
  const [activeTabId, setActiveTabId] = useState(tabs[0]?.id ?? '');
  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  return (
    <div className="space-y-3">
      <h3 className="font-display text-base font-semibold text-[#1D1D1F]">{heading}</h3>
      <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#F5F5F7] p-1.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              playClickSound();
              setActiveTabId(tab.id);
            }}
            className={`min-h-[38px] flex-1 basis-[130px] rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              activeTab.id === tab.id
                ? 'bg-white text-[#1D1D1F] shadow-sm'
                : 'text-[#6E6E73] hover:text-[#1D1D1F]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-[#E5E5EA] bg-[#FBFBFD] p-4 sm:p-5">
        <h4 className="font-display text-sm font-bold text-[#1D1D1F] sm:text-base">{activeTab.title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-[#424245]">{activeTab.body}</p>
        {activeTab.highlights && activeTab.highlights.length > 0 && (
          <ul className="mt-3 space-y-1.5 border-t border-[#E5E5EA] pt-3 text-xs text-[#424245]">
            {activeTab.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0071E3]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function CarouselBlock({
  heading,
  cards,
}: {
  heading: string;
  cards: { id: string; kicker: string; title: string; description: string; note?: string }[];
}) {
  const [idx, setIdx] = useState(0);
  const card = cards[idx];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-base font-semibold text-[#1D1D1F]">{heading}</h3>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="การ์ดก่อนหน้า"
            onClick={() => {
              playClickSound();
              setIdx((prev) => (prev - 1 + cards.length) % cards.length);
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D2D2D7] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="tabular-nums px-1 text-xs text-[#6E6E73]">
            {idx + 1} / {cards.length}
          </span>
          <button
            type="button"
            aria-label="การ์ดถัดไป"
            onClick={() => {
              playClickSound();
              setIdx((prev) => (prev + 1) % cards.length);
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D2D2D7] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E5E5EA] bg-[#F5F5F7] p-5">
        <div className="text-xs font-semibold text-[#0071E3]">{card.kicker}</div>
        <h4 className="mt-1 font-display text-base font-bold text-[#1D1D1F]">{card.title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-[#424245]">{card.description}</p>
        {card.note && (
          <div className="mt-3 border-t border-[#E5E5EA] pt-2.5 text-xs text-[#6E6E73]">
            หมายเหตุ: {card.note}
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// Formative Checkpoints (Think, MCQ, True/False, Fill-in-blank, Matching)
// =========================================================================

function CheckpointCard({
  checkpoint,
  onCorrect,
}: {
  checkpoint: CheckpointActivity;
  onCorrect: () => void;
}) {
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const [selectedTf, setSelectedTf] = useState<boolean | null>(null);
  const [selectedWord, setSelectedWord] = useState<string>('');
  const [thinkText, setThinkText] = useState('');
  const [showModelAnswer, setShowModelAnswer] = useState(false);

  // Matching state
  const [matchSelections, setMatchSelections] = useState<Record<string, string>>({});
  const [activeLeftId, setActiveLeftId] = useState<string | null>(null);

  const handleCorrectAnswer = (msg: string) => {
    playCorrectSound();
    onCorrect();
    setFeedback({ isCorrect: true, message: msg });
  };

  const handleWrongAnswer = (msg: string) => {
    playWrongSound();
    setFeedback({ isCorrect: false, message: msg });
  };

  return (
    <div className="rounded-3xl border border-[#0071E3]/25 bg-white p-5 sm:p-7">
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#0071E3]">
        <HelpCircle className="h-4 w-4" />
        <span>
          กิจกรรมชวนคิดและตรวจสอบความเข้าใจ ·{' '}
          {checkpoint.type === 'think'
            ? 'คำถามชวนคิด'
            : checkpoint.type === 'mcq'
            ? 'ปรนัย'
            : checkpoint.type === 'truefalse'
            ? 'ถูก / ผิด'
            : checkpoint.type === 'fill'
            ? 'เติมคำ'
            : 'จับคู่'}
        </span>
      </div>

      <p className="text-sm font-semibold leading-relaxed text-[#1D1D1F] sm:text-base">
        {checkpoint.prompt}
      </p>

      {/* 1. Think & Reflect */}
      {checkpoint.type === 'think' && (
        <div className="mt-4 space-y-3">
          <p className="text-xs text-[#6E6E73]">คำใบ้: {checkpoint.hint}</p>
          <textarea
            rows={3}
            value={thinkText}
            onChange={(e) => setThinkText(e.target.value)}
            placeholder="พิมพ์แนวคิดของนักเรียนสั้นๆ ที่นี่..."
            className="w-full rounded-xl border border-[#D2D2D7] bg-[#FBFBFD] p-3 text-sm text-[#1D1D1F] outline-none focus:border-[#0071E3] focus:bg-white"
          />
          <button
            type="button"
            onClick={() => {
              playCorrectSound();
              onCorrect();
              setShowModelAnswer(true);
            }}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#0071E3] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0077ED]"
          >
            <Play className="h-3.5 w-3.5" />
            <span>ดูแนวคำตอบและเปรียบเทียบ</span>
          </button>

          {showModelAnswer && (
            <div className="rounded-2xl bg-[#34C759]/10 p-4 text-sm text-[#1D1D1F]">
              <div className="text-xs font-semibold text-[#1D8348]">แนวคำตอบที่แนะนำ</div>
              <p className="mt-1 leading-relaxed">{checkpoint.modelAnswer}</p>
            </div>
          )}
        </div>
      )}

      {/* 2. MCQ */}
      {checkpoint.type === 'mcq' && (
        <div className="mt-4 space-y-2.5">
          {checkpoint.options.map((opt, idx) => {
            const chosen = selectedMcq === idx;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setSelectedMcq(idx);
                  if (idx === checkpoint.correctIndex) {
                    handleCorrectAnswer(checkpoint.explanation);
                  } else {
                    handleWrongAnswer('ลองพิจารณาอีกครั้งนะ คำตอบนี้ยังไม่ตรงประเด็น');
                  }
                }}
                className={`flex min-h-[46px] w-full items-center rounded-xl border px-4 py-3 text-left text-sm transition ${
                  chosen
                    ? idx === checkpoint.correctIndex
                      ? 'border-[#34C759] bg-[#34C759]/10 font-medium text-[#1D1D1F]'
                      : 'border-[#FF9F0A] bg-[#FF9F0A]/10 text-[#1D1D1F]'
                    : 'border-[#E5E5EA] bg-[#F5F5F7] text-[#1D1D1F] hover:border-[#C7C7CC]'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {/* 3. True / False */}
      {checkpoint.type === 'truefalse' && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          {[
            { label: 'ถูก (ใช่)', val: true },
            { label: 'ผิด (ไม่ใช่)', val: false },
          ].map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={() => {
                setSelectedTf(btn.val);
                if (btn.val === checkpoint.correctAnswer) {
                  handleCorrectAnswer(checkpoint.explanation);
                } else {
                  handleWrongAnswer('ยังไม่ถูกต้อง ลองทบทวนข้อความด้านบนอีกครั้ง');
                }
              }}
              className={`min-h-[48px] rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                selectedTf === btn.val
                  ? btn.val === checkpoint.correctAnswer
                    ? 'border-[#34C759] bg-[#34C759]/10 text-[#1D8348]'
                    : 'border-[#FF9F0A] bg-[#FF9F0A]/10 text-[#9A5B00]'
                  : 'border-[#E5E5EA] bg-[#F5F5F7] text-[#1D1D1F] hover:border-[#C7C7CC]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      )}

      {/* 4. Fill in the blank */}
      {checkpoint.type === 'fill' && (
        <div className="mt-4 space-y-4">
          <div className="rounded-2xl bg-[#F5F5F7] p-4 text-sm leading-relaxed text-[#1D1D1F]">
            <span>{checkpoint.beforeBlank}</span>
            <span className="mx-1 inline-block min-w-[110px] border-b-2 border-[#0071E3] px-2 text-center font-semibold text-[#0071E3]">
              {selectedWord || '..........'}
            </span>
            <span>{checkpoint.afterBlank}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {checkpoint.wordBank.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => {
                  setSelectedWord(word);
                  if (word === checkpoint.correctWord) {
                    handleCorrectAnswer(checkpoint.explanation);
                  } else {
                    handleWrongAnswer(`"${word}" ยังไม่ตรงกับใจความสำคัญ ลองเลือกคำอื่นดูนะ`);
                  }
                }}
                className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                  selectedWord === word
                    ? word === checkpoint.correctWord
                      ? 'border-[#34C759] bg-[#34C759]/15 text-[#1D8348]'
                      : 'border-[#FF9F0A] bg-[#FF9F0A]/15 text-[#9A5B00]'
                    : 'border-[#D2D2D7] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7]'
                }`}
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 5. Matching Pairs */}
      {checkpoint.type === 'match' && (
        <div className="mt-4 space-y-3">
          <p className="text-xs text-[#6E6E73]">
            วิธีเล่น: แตะรายการฝั่งซ้าย 1 ข้อ แล้วแตะคู่ที่ตรงกันทางฝั่งขวา
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              {checkpoint.pairs.map((p) => {
                const matchedRight = matchSelections[p.id];
                const isSelected = activeLeftId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setActiveLeftId(p.id);
                    }}
                    className={`min-h-[48px] w-full rounded-xl border p-3 text-left text-xs transition ${
                      isSelected
                        ? 'border-[#0071E3] bg-[#0071E3]/10 font-semibold text-[#1D1D1F]'
                        : matchedRight
                        ? 'border-[#34C759]/60 bg-[#34C759]/10 text-[#1D1D1F]'
                        : 'border-[#E5E5EA] bg-[#F5F5F7] text-[#1D1D1F]'
                    }`}
                  >
                    <div>{p.left}</div>
                    {matchedRight && (
                      <div className="mt-1 text-[11px] font-medium text-[#1D8348]">
                        จับคู่กับ: {matchedRight}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              {[...checkpoint.pairs]
                .sort((a, b) => a.right.localeCompare(b.right, 'th'))
                .map((p) => (
                  <button
                    key={`r-${p.id}`}
                    type="button"
                    disabled={!activeLeftId}
                    onClick={() => {
                      if (!activeLeftId) return;
                      const targetPair = checkpoint.pairs.find((item) => item.id === activeLeftId);
                      if (!targetPair) return;
                      if (targetPair.right === p.right) {
                        const updated = { ...matchSelections, [activeLeftId]: p.right };
                        setMatchSelections(updated);
                        setActiveLeftId(null);
                        if (Object.keys(updated).length === checkpoint.pairs.length) {
                          handleCorrectAnswer(checkpoint.explanation);
                        } else {
                          playCorrectSound();
                        }
                      } else {
                        handleWrongAnswer('คู่นี้ยังไม่ตรงกัน ลองสังเกตความหมายอีกครั้ง');
                      }
                    }}
                    className="min-h-[48px] w-full rounded-xl border border-[#D2D2D7] bg-white p-3 text-left text-xs text-[#1D1D1F] transition hover:bg-[#F5F5F7] disabled:opacity-60"
                  >
                    {p.right}
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`mt-4 flex items-start gap-2.5 rounded-2xl p-4 text-xs sm:text-sm ${
            feedback.isCorrect
              ? 'bg-[#34C759]/12 text-[#1D8348]'
              : 'bg-[#FF9F0A]/12 text-[#9A5B00]'
          }`}
        >
          {feedback.isCorrect ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <p className="leading-relaxed">{feedback.message}</p>
        </div>
      )}
    </div>
  );
}
