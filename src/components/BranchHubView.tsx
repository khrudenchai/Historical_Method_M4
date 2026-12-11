import { ArrowRight, Award, CheckCircle2, Layers, Lock, LogOut, Sparkles } from 'lucide-react';
import { MAIN_BRANCHES } from '../data/lessonsData';
import { QuizResultRecord, StudentProfile, TopicModule } from '../types';
import { playClickSound } from '../utils/sound';

interface BranchHubViewProps {
  student: StudentProfile;
  completedLessons: Record<string, boolean>;
  quizResults: Record<string, QuizResultRecord>;
  onSelectTopic: (topic: TopicModule) => void;
  onOpenFlashCards: (topic: TopicModule) => void;
  onViewScoreCard: (topicId: string) => void;
  onLogout: () => void;
}

export function BranchHubView({
  student,
  completedLessons,
  quizResults,
  onSelectTopic,
  onOpenFlashCards,
  onViewScoreCard,
  onLogout,
}: BranchHubViewProps) {
  const totalTopics = 6;
  const completedCount = Object.values(quizResults).length;

  return (
    <main className="safe-bottom-pad mx-auto max-w-6xl px-5 pt-6 sm:px-8 sm:pt-8">
      {/* Hero Student Header */}
      <section className="rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#6E6E73]">
              <span>วิชาประวัติศาสตร์ไทย (ส30101)</span>
              <span aria-hidden="true">·</span>
              <span>หน่วยการเรียนรู้ที่ 2 : การสร้างองค์ความรู้ใหม่ทางประวัติศาสตร์ไทย</span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold text-[#1D1D1F] sm:text-3xl">
              สวัสดี, {student.fullName}
            </h1>
            <p className="mt-1 text-sm text-[#6E6E73]">
              ชั้น {student.classroom} · เลขที่ {student.studentNumber} · ทดสอบเสร็จสิ้นแล้ว{' '}
              <span className="tabular-nums font-semibold text-[#1D1D1F]">
                {completedCount} / {totalTopics}
              </span>{' '}
              หัวข้อ
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                playClickSound();
                onLogout();
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#D2D2D7] bg-[#FBFBFD] px-4 py-2 text-xs font-medium text-[#1D1D1F] transition hover:bg-[#F5F5F7]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>เปลี่ยนข้อมูลผู้เรียน</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4 Main Branches */}
      <section className="mt-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#1D1D1F] sm:text-2xl">
              เลือกหัวข้อเรื่องที่ต้องการศึกษา
            </h2>
            <p className="mt-1 text-sm text-[#6E6E73]">
              ศึกษาเนื้อหาทีละขั้นตอน ฝึกทบทวนด้วย Flash Card และทำแบบทดสอบเก็บคะแนน 5 ตัวเลือก
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {MAIN_BRANCHES.map((branch) => (
            <div
              key={branch.id}
              className="rounded-3xl border border-[#E5E5EA] bg-white p-5 sm:p-7"
            >
              <div className="mb-5 border-b border-[#F2F2F7] pb-4">
                <div className="text-xs font-semibold text-[#0071E3]">{branch.label}</div>
                <h3 className="mt-1 font-display text-lg font-bold text-[#1D1D1F] sm:text-xl">
                  {branch.title}
                </h3>
                <p className="mt-1 text-sm text-[#6E6E73]">{branch.subtitle}</p>
              </div>

              <div
                className={`grid gap-4 ${
                  branch.topics.length > 1 ? 'md:grid-cols-3' : 'grid-cols-1'
                }`}
              >
                {branch.topics.map((topic) => {
                  const quizRecord = quizResults[topic.id];
                  const isStudied = Boolean(completedLessons[topic.id]);
                  const isLocked = Boolean(quizRecord?.locked);

                  return (
                    <article
                      key={topic.id}
                      className="flex flex-col justify-between rounded-2xl bg-[#F5F5F7] p-5 transition-colors"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#0071E3]">{topic.branchNumber}</span>
                          <span className="tabular-nums text-[#6E6E73]">
                            ~{topic.estimatedMinutes} นาที
                          </span>
                        </div>

                        <h4 className="mt-2 font-display text-base font-bold text-[#1D1D1F]">
                          {topic.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#424245]">
                          {topic.description}
                        </p>

                        {/* Status Line */}
                        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                          {quizRecord ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-[#1D8348]">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span className="tabular-nums">
                                คะแนนล่าสุด: {quizRecord.score}/{quizRecord.total} ({quizRecord.percentage}%)
                              </span>
                            </span>
                          ) : isStudied ? (
                            <span className="inline-flex items-center gap-1 font-medium text-[#0071E3]">
                              <Sparkles className="h-3.5 w-3.5" />
                              <span>เรียนจบแล้ว · พร้อมทำแบบทดสอบ</span>
                            </span>
                          ) : (
                            <span className="text-[#6E6E73]">ยังไม่ได้เริ่มเรียน</span>
                          )}

                          {isLocked && (
                            <span className="inline-flex items-center gap-1 text-[#6E6E73]">
                              <Lock className="h-3 w-3" />
                              <span>ต้องเข้าเรียนซ้ำก่อนสอบใหม่</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#E5E5EA] pt-4">
                        <button
                          type="button"
                          onClick={() => {
                            playClickSound();
                            onSelectTopic(topic);
                          }}
                          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0071E3] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0077ED] whitespace-nowrap"
                        >
                          <span>{quizRecord ? 'เข้าเรียนซ้ำอีกครั้ง' : 'เข้าสู่บทเรียน'}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            playClickSound();
                            onOpenFlashCards(topic);
                          }}
                          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#D2D2D7] bg-white px-3.5 py-2 text-xs font-medium text-[#1D1D1F] transition hover:bg-[#FBFBFD] whitespace-nowrap"
                        >
                          <Layers className="h-3.5 w-3.5 text-[#0071E3]" />
                          <span>Flash Card</span>
                        </button>

                        {quizRecord && (
                          <button
                            type="button"
                            onClick={() => {
                              playClickSound();
                              onViewScoreCard(topic.id);
                            }}
                            className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#1D8348]/30 bg-white px-3.5 py-2 text-xs font-semibold text-[#1D8348] transition hover:bg-[#1D8348]/5 whitespace-nowrap"
                          >
                            <Award className="h-3.5 w-3.5" />
                            <span>ดูการ์ดสรุปคะแนน (ส่ง D-Classroom)</span>
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
