import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Shuffle, Square, Volume2, XCircle } from 'lucide-react';
import { GradedQuizQuestion, QuizResultRecord, TopicModule } from '../types';
import {
  playCelebrationSound,
  playClickSound,
  playCorrectSound,
  playWrongSound,
  speakThai,
  stopSpeaking,
} from '../utils/sound';
import { ConfettiIntensity } from './ConfettiBurst';

interface GradedQuizViewProps {
  topic: TopicModule;
  onComplete: (record: QuizResultRecord) => void;
  onCancel: () => void;
  onTriggerConfetti: (intensity?: ConfettiIntensity) => void;
}

const CHOICE_LABELS = ['ก', 'ข', 'ค', 'ง', 'จ'];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildRandomizedQuestions(source: GradedQuizQuestion[]): GradedQuizQuestion[] {
  const shuffledQuestions = shuffleArray(source);
  return shuffledQuestions.map((q) => {
    const indexedOptions = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    const shuffledOptions = shuffleArray(indexedOptions);
    const newCorrectIndex = shuffledOptions.findIndex((opt) => opt.isCorrect);

    return {
      ...q,
      options: shuffledOptions.map((o) => o.text) as [string, string, string, string, string],
      correctIndex: newCorrectIndex,
    };
  });
}

export function GradedQuizView({
  topic,
  onComplete,
  onCancel,
  onTriggerConfetti,
}: GradedQuizViewProps) {
  // Randomize both question order and 5-option order on every new quiz session
  const questions = useMemo(() => buildRandomizedQuestions(topic.gradedQuiz), [topic.id, topic.gradedQuiz]);

  const [qIdx, setQIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentQ = questions[qIdx];
  const isAnswered = selectedChoice !== null;
  const isLastQuestion = qIdx === questions.length - 1;

  useEffect(() => {
    stopSpeaking();
    setIsSpeaking(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [qIdx]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleSelectOption = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedChoice(optIdx);
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));

    if (optIdx === currentQ.correctIndex) {
      playCorrectSound();
      onTriggerConfetti('normal');
    } else {
      playWrongSound();
    }
  };

  const handleListenQuestion = () => {
    playClickSound();
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const choicesText = currentQ.options
      .map((opt, idx) => `ตัวเลือก ${CHOICE_LABELS[idx]} ${opt}`)
      .join('. ');
    const ok = speakThai(
      `ข้อที่ ${qIdx + 1}. ${currentQ.question}. ${choicesText}`,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
    if (!ok) {
      setIsSpeaking(false);
    }
  };

  const handleNextOrFinish = () => {
    playClickSound();
    stopSpeaking();
    if (!isLastQuestion) {
      setQIdx((prev) => prev + 1);
      setSelectedChoice(null);
      return;
    }

    // Calculate score & K-P-A breakdown
    let totalCorrect = 0;
    const breakdown = {
      K: { correct: 0, total: 0 },
      P: { correct: 0, total: 0 },
      A: { correct: 0, total: 0 },
    };

    questions.forEach((q) => {
      const chosen = answers[q.id];
      const right = chosen === q.correctIndex;
      breakdown[q.objectiveTag].total += 1;
      if (right) {
        totalCorrect += 1;
        breakdown[q.objectiveTag].correct += 1;
      }
    });

    const percentage = Math.round((totalCorrect / questions.length) * 100);
    const isPerfect = totalCorrect === questions.length;
    const nowFormatted = new Date().toLocaleString('th-TH', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    playCelebrationSound();
    if (isPerfect) {
      // Extra celebration chime + multi-wave long ribbon confetti bursts!
      window.setTimeout(() => {
        playCorrectSound();
      }, 450);
      window.setTimeout(() => {
        playCelebrationSound();
      }, 1250);
      onTriggerConfetti('grand');
    } else {
      onTriggerConfetti('celebration');
    }

    onComplete({
      topicId: topic.id,
      topicTitle: topic.title,
      score: totalCorrect,
      total: questions.length,
      percentage,
      completedAt: nowFormatted,
      locked: true,
      objectiveBreakdown: breakdown,
    });
  };

  return (
    <main className="safe-bottom-pad mx-auto max-w-3xl px-5 pt-5 sm:px-8 sm:pt-7">
      {/* Top Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            playClickSound();
            stopSpeaking();
            onCancel();
          }}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#D2D2D7] bg-white px-3.5 py-2 text-xs font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>กลับไปบทเรียน</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#6E6E73]">
          <Shuffle className="h-3.5 w-3.5 text-[#0071E3]" />
          <span className="tabular-nums">
            แบบทดสอบเก็บคะแนน (สุ่มข้อและตัวเลือก) · ข้อที่ {qIdx + 1} / {questions.length}
          </span>
        </div>
      </div>

      {/* Progress Strip */}
      <div className="mb-4 flex gap-1">
        {questions.map((q, idx) => (
          <div
            key={q.id}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              idx < qIdx ? 'bg-[#34C759]' : idx === qIdx ? 'bg-[#0071E3]' : 'bg-[#E5E5EA]'
            }`}
          />
        ))}
      </div>

      {/* Quiz Card */}
      <section className="rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2F2F7] pb-4">
          <div>
            <div className="text-xs font-semibold text-[#0071E3]">
              {topic.branchNumber} · วัดจุดประสงค์ด้าน{' '}
              {currentQ.objectiveTag === 'K'
                ? 'ความรู้ (K)'
                : currentQ.objectiveTag === 'P'
                ? 'ทักษะ/กระบวนการ (P)'
                : 'เจตคติ (A)'}
            </div>
            <div className="mt-0.5 text-xs text-[#6E6E73]">{topic.title}</div>
          </div>

          <button
            type="button"
            onClick={handleListenQuestion}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition whitespace-nowrap ${
              isSpeaking
                ? 'bg-[#1D1D1F] text-white'
                : 'border border-[#D2D2D7] bg-[#FBFBFD] text-[#1D1D1F] hover:bg-[#F5F5F7]'
            }`}
          >
            {isSpeaking ? (
              <>
                <Square className="h-3.5 w-3.5 fill-current" />
                <span>หยุดอ่าน</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-[#0071E3]" />
                <span>ฟังเสียงโจทย์</span>
              </>
            )}
          </button>
        </div>

        {/* Question Area */}
        <div className="mt-6 rounded-2xl bg-[#F5F5F7] p-5">
          <h2 className="font-display text-base font-bold leading-relaxed text-[#1D1D1F] sm:text-lg">
            {qIdx + 1}. {currentQ.question}
          </h2>
        </div>

        {/* 5 Multiple-Choice Options Area */}
        <div className="mt-6 space-y-3">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedChoice === idx;
            const isCorrect = idx === currentQ.correctIndex;

            let cardStyle =
              'border-[#E5E5EA] bg-white text-[#1D1D1F] hover:border-[#0071E3] hover:bg-[#FBFBFD]';
            if (isAnswered) {
              if (isCorrect) {
                cardStyle = 'border-[#34C759] bg-[#34C759]/10 text-[#1D1D1F]';
              } else if (isSelected && !isCorrect) {
                cardStyle = 'border-[#FF9F0A] bg-[#FF9F0A]/10 text-[#1D1D1F]';
              } else {
                cardStyle = 'border-[#E5E5EA] bg-[#FBFBFD] text-[#6E6E73] opacity-75';
              }
            }

            return (
              <button
                key={`${currentQ.id}-${idx}`}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`flex min-h-[52px] w-full items-start gap-3.5 rounded-2xl border p-4 text-left text-sm transition ${cardStyle}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                    isAnswered && isCorrect
                      ? 'bg-[#34C759] text-white'
                      : isAnswered && isSelected
                      ? 'bg-[#FF9F0A] text-white'
                      : 'bg-[#F5F5F7] text-[#1D1D1F]'
                  }`}
                >
                  {CHOICE_LABELS[idx]}
                </span>
                <span className="pt-0.5 leading-relaxed">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback & Next Button */}
        {isAnswered && (
          <div className="mt-6 space-y-4 border-t border-[#F2F2F7] pt-5">
            <div
              className={`flex items-start gap-2.5 rounded-2xl p-4 text-sm ${
                selectedChoice === currentQ.correctIndex
                  ? 'bg-[#34C759]/12 text-[#1D8348]'
                  : 'bg-[#FF9F0A]/12 text-[#9A5B00]'
              }`}
            >
              {selectedChoice === currentQ.correctIndex ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
              )}
              <div>
                <div className="font-semibold">
                  {selectedChoice === currentQ.correctIndex
                    ? 'ถูกต้อง! เยี่ยมมาก'
                    : `คำตอบที่ถูกต้องคือตัวเลือก ${CHOICE_LABELS[currentQ.correctIndex]}`}
                </div>
                <p className="mt-1 leading-relaxed text-[#1D1D1F]">{currentQ.explanation}</p>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNextOrFinish}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#0071E3] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0077ED]"
              >
                <span>{isLastQuestion ? 'สรุปผลและรับการ์ดคะแนน' : 'ข้อถัดไป'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
