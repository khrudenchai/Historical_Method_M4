import { useCallback, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ALL_TOPICS } from './data/lessonsData';
import { QuizResultRecord, StudentProfile, TopicModule } from './types';
import {
  playClickSound,
  resumeAudioContext,
  setSoundMuted,
  stopSpeaking,
} from './utils/sound';
import { ConfettiBurst, ConfettiIntensity } from './components/ConfettiBurst';
import { LoginView } from './components/LoginView';
import { BranchHubView } from './components/BranchHubView';
import { LessonPlayerView } from './components/LessonPlayerView';
import { GradedQuizView } from './components/GradedQuizView';
import { ScoreSummaryCard } from './components/ScoreSummaryCard';
import { FlashCardModal } from './components/FlashCardModal';

type AppScreen = 'login' | 'hub' | 'lesson' | 'quiz' | 'scorecard';

const STORAGE_KEYS = {
  STUDENT: 'th_hist_m4_student_v1',
  STUDIED: 'th_hist_m4_studied_v1',
  RESULTS: 'th_hist_m4_results_v1',
  MUTED: 'th_hist_m4_muted_v1',
  MASTERED_CARDS: 'th_hist_m4_mastered_cards_v1',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [student, setStudent] = useState<StudentProfile | null>(() =>
    readJson<StudentProfile | null>(STORAGE_KEYS.STUDENT, null)
  );
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>(() =>
    readJson<Record<string, boolean>>(STORAGE_KEYS.STUDIED, {})
  );
  const [quizResults, setQuizResults] = useState<Record<string, QuizResultRecord>>(() =>
    readJson<Record<string, QuizResultRecord>>(STORAGE_KEYS.RESULTS, {})
  );
  const [masteredCardsByTopic, setMasteredCardsByTopic] = useState<Record<string, string[]>>(() =>
    readJson<Record<string, string[]>>(STORAGE_KEYS.MASTERED_CARDS, {})
  );
  const [isMuted, setIsMuted] = useState<boolean>(() =>
    readJson<boolean>(STORAGE_KEYS.MUTED, false)
  );

  const [screen, setScreen] = useState<AppScreen>(() => (student ? 'hub' : 'login'));
  const [activeTopicId, setActiveTopicId] = useState<string>(ALL_TOPICS[0].id);
  const [quizUnlockedInSession, setQuizUnlockedInSession] = useState<Record<string, boolean>>({});
  const [flashCardTopic, setFlashCardTopic] = useState<TopicModule | null>(null);

  const [confettiState, setConfettiState] = useState<{
    key: number;
    intensity: ConfettiIntensity;
  }>({ key: 0, intensity: 'normal' });

  useEffect(() => {
    setSoundMuted(isMuted);
    try {
      localStorage.setItem(STORAGE_KEYS.MUTED, JSON.stringify(isMuted));
    } catch {
      // ignore storage errors
    }
  }, [isMuted]);

  useEffect(() => {
    const unlock = () => {
      void resumeAudioContext();
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const activeTopic = ALL_TOPICS.find((t) => t.id === activeTopicId) ?? ALL_TOPICS[0];

  const triggerConfetti = useCallback((intensity: ConfettiIntensity = 'normal') => {
    setConfettiState((prev) => ({ key: prev.key + 1, intensity }));
  }, []);

  const handleToggleMasteredCard = useCallback((topicId: string, cardId: string) => {
    setMasteredCardsByTopic((prev) => {
      const currentList = prev[topicId] ?? [];
      const exists = currentList.includes(cardId);
      const nextList = exists
        ? currentList.filter((id) => id !== cardId)
        : [...currentList, cardId];
      const nextState = { ...prev, [topicId]: nextList };
      try {
        localStorage.setItem(STORAGE_KEYS.MASTERED_CARDS, JSON.stringify(nextState));
      } catch {
        // ignore
      }
      return nextState;
    });
  }, []);

  const handleLogin = (profile: StudentProfile) => {
    setStudent(profile);
    try {
      localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(profile));
    } catch {
      // ignore
    }
    setScreen('hub');
  };

  const handleLogout = () => {
    stopSpeaking();
    setScreen('login');
  };

  const handleSelectTopic = (topic: TopicModule) => {
    stopSpeaking();
    setActiveTopicId(topic.id);
    setQuizUnlockedInSession((prev) => ({ ...prev, [topic.id]: false }));
    setScreen('lesson');
  };

  const handleReachFinalStep = useCallback((topicId: string) => {
    setCompletedLessons((prev) => {
      if (prev[topicId]) return prev;
      const next = { ...prev, [topicId]: true };
      try {
        localStorage.setItem(STORAGE_KEYS.STUDIED, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });

    setQuizUnlockedInSession((prev) => {
      if (prev[topicId]) return prev;
      return { ...prev, [topicId]: true };
    });
  }, []);

  const handleQuizComplete = (record: QuizResultRecord) => {
    setQuizResults((prev) => {
      const next = { ...prev, [record.topicId]: record };
      try {
        localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });

    setQuizUnlockedInSession((prev) => ({ ...prev, [record.topicId]: false }));
    setScreen('scorecard');
  };

  const handleToggleSound = async () => {
    await resumeAudioContext();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      setSoundMuted(false);
      playClickSound();
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <ConfettiBurst triggerKey={confettiState.key} intensity={confettiState.intensity} />

      <header className="sticky top-0 z-40 border-b border-[#E5E5EA]/80 bg-[#FBFBFD]/85 backdrop-blur-md">
        <div
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8"
          style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))' }}
        >
          <button
            type="button"
            onClick={() => {
              playClickSound();
              stopSpeaking();
              if (student) setScreen('hub');
            }}
            className="truncate text-left font-display text-sm font-bold tracking-tight text-[#1D1D1F] sm:text-base"
          >
            ประวัติศาสตร์ไทย ม.4 (ส30101)
          </button>

          <div className="flex items-center gap-3 shrink-0">
            {student && screen !== 'login' && (
              <span className="hidden text-xs text-[#6E6E73] sm:inline">
                {student.fullName} · {student.classroom} เลขที่ {student.studentNumber}
              </span>
            )}

            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={isMuted ? 'เปิดเสียงประกอบ' : 'ปิดเสียงประกอบ'}
              title={isMuted ? 'เปิดเสียงประกอบ' : 'ปิดเสียงประกอบ'}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                isMuted
                  ? 'border-[#D2D2D7] bg-white text-[#8E8E93]'
                  : 'border-[#0071E3]/25 bg-[#0071E3]/10 text-[#0071E3]'
              }`}
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {screen === 'login' || !student ? (
        <LoginView initialProfile={student} onLogin={handleLogin} />
      ) : screen === 'hub' ? (
        <BranchHubView
          student={student}
          completedLessons={completedLessons}
          quizResults={quizResults}
          onSelectTopic={handleSelectTopic}
          onOpenFlashCards={(topic) => setFlashCardTopic(topic)}
          onViewScoreCard={(topicId) => {
            setActiveTopicId(topicId);
            setScreen('scorecard');
          }}
          onLogout={handleLogout}
        />
      ) : screen === 'lesson' ? (
        <LessonPlayerView
          key={activeTopic.id}
          topic={activeTopic}
          quizRecord={quizResults[activeTopic.id]}
          isQuizUnlocked={Boolean(quizUnlockedInSession[activeTopic.id])}
          onReachFinalStep={handleReachFinalStep}
          onOpenFlashCards={() => setFlashCardTopic(activeTopic)}
          onStartQuiz={() => setScreen('quiz')}
          onBackToHub={() => setScreen('hub')}
          onTriggerConfetti={() => triggerConfetti('normal')}
        />
      ) : screen === 'quiz' ? (
        <GradedQuizView
          key={`quiz-${activeTopic.id}`}
          topic={activeTopic}
          onComplete={handleQuizComplete}
          onCancel={() => setScreen('lesson')}
          onTriggerConfetti={triggerConfetti}
        />
      ) : (
        quizResults[activeTopic.id] && (
          <ScoreSummaryCard
            student={student}
            topic={activeTopic}
            record={quizResults[activeTopic.id]}
            onOpenFlashCards={() => setFlashCardTopic(activeTopic)}
            onBackToHub={() => setScreen('hub')}
          />
        )
      )}

      {flashCardTopic && (
        <FlashCardModal
          topicId={flashCardTopic.id}
          topicTitle={flashCardTopic.title}
          cards={flashCardTopic.flashCards}
          masteredIds={masteredCardsByTopic[flashCardTopic.id] ?? []}
          onToggleMastered={handleToggleMasteredCard}
          onClose={() => setFlashCardTopic(null)}
        />
      )}
    </div>
  );
}
