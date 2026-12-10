import { Award, Camera, CheckCircle2, Home, Layers, Lock } from 'lucide-react';
import { QuizResultRecord, StudentProfile, TopicModule } from '../types';
import { playClickSound } from '../utils/sound';

interface ScoreSummaryCardProps {
  student: StudentProfile;
  topic: TopicModule;
  record: QuizResultRecord;
  onOpenFlashCards: () => void;
  onBackToHub: () => void;
}

export function ScoreSummaryCard({
  student,
  topic,
  record,
  onOpenFlashCards,
  onBackToHub,
}: ScoreSummaryCardProps) {
  const passed = record.percentage >= 60;

  return (
    <main className="safe-bottom-pad mx-auto max-w-2xl px-5 pt-6 sm:px-8 sm:pt-10">
      {/* Screenshot-Ready Score Summary Card */}
      <section
        aria-label="การ์ดสรุปคะแนน"
        className="overflow-hidden rounded-3xl border border-[#D2D2D7] bg-white shadow-sm"
      >
        {/* Card Header */}
        <div className="border-b border-[#E5E5EA] bg-[#F5F5F7] px-6 py-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6E73]">
            <span>วิชาประวัติศาสตร์ไทย (ส30101) · ชั้น ม.4</span>
            <span className="tabular-nums">{record.completedAt}</span>
          </div>
          <div className="mt-2 flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0071E3] text-white">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-[#1D1D1F] sm:text-xl">
                การ์ดสรุปคะแนนการเรียนรู้
              </h1>
              <p className="text-xs text-[#6E6E73]">{topic.branchNumber}</p>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="space-y-6 p-6 sm:p-8">
          {/* Student Details */}
          <div className="grid gap-4 rounded-2xl bg-[#F5F5F7] p-4 sm:grid-cols-3">
            <div>
              <div className="text-xs text-[#6E6E73]">ชื่อ-นามสกุล</div>
              <div className="mt-0.5 text-sm font-semibold text-[#1D1D1F]">{student.fullName}</div>
            </div>
            <div>
              <div className="text-xs text-[#6E6E73]">ชั้น</div>
              <div className="mt-0.5 text-sm font-semibold text-[#1D1D1F]">{student.classroom}</div>
            </div>
            <div>
              <div className="text-xs text-[#6E6E73]">เลขที่</div>
              <div className="tabular-nums mt-0.5 text-sm font-semibold text-[#1D1D1F]">
                {student.studentNumber}
              </div>
            </div>
          </div>

          {/* Topic Title */}
          <div>
            <div className="text-xs font-medium text-[#6E6E73]">ชื่อเรื่องที่เรียน</div>
            <h2 className="mt-1 font-display text-base font-bold text-[#1D1D1F] sm:text-lg">
              {record.topicTitle}
            </h2>
          </div>

          {/* Main Score Display */}
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E5E5EA] bg-[#FBFBFD] p-5 sm:flex-row">
            <div>
              <div className="text-xs font-medium text-[#6E6E73]">ผลการประเมินแบบทดสอบ 5 ตัวเลือก</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="tabular-nums font-display text-4xl font-bold text-[#0071E3]">
                  {record.score}
                </span>
                <span className="tabular-nums text-lg font-medium text-[#6E6E73]">
                  / {record.total} คะแนน ({record.percentage}%)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-sm font-semibold">
              <CheckCircle2
                className={`h-5 w-5 ${passed ? 'text-[#1D8348]' : 'text-[#9A5B00]'}`}
              />
              <span className={passed ? 'text-[#1D8348]' : 'text-[#9A5B00]'}>
                {record.score === record.total
                  ? 'ยอดเยี่ยม! ได้คะแนนเต็มตามจุดประสงค์การเรียนรู้'
                  : passed
                  ? 'ผ่านเกณฑ์จุดประสงค์การเรียนรู้'
                  : 'ควรทบทวนบทเรียนเพิ่มเติม'}
              </span>
            </div>
          </div>

          {/* K-P-A Breakdown */}
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { key: 'K' as const, label: 'ความรู้ (K)' },
              { key: 'P' as const, label: 'ทักษะ (P)' },
              { key: 'A' as const, label: 'เจตคติ (A)' },
            ].map((item) => {
              const stat = record.objectiveBreakdown[item.key];
              return (
                <div key={item.key} className="rounded-xl bg-[#F5F5F7] p-3">
                  <div className="text-xs text-[#6E6E73]">{item.label}</div>
                  <div className="tabular-nums mt-1 text-base font-bold text-[#1D1D1F]">
                    {stat.correct}/{stat.total}
                  </div>
                </div>
              );
            })}
          </div>

          {/* D-Classroom Screenshot Recommendation */}
          <div className="flex items-start gap-3 rounded-2xl bg-[#0071E3]/8 p-4">
            <Camera className="mt-0.5 h-5 w-5 shrink-0 text-[#0071E3]" />
            <div className="text-xs leading-relaxed text-[#1D1D1F] sm:text-sm">
              <span className="font-semibold text-[#0071E3]">คำแนะนำการส่งงาน: </span>
              กรุณาถ่ายภาพหน้าจอ (Screenshot) <strong>&ldquo;การ์ดสรุปคะแนน&rdquo;</strong> นี้
              แล้วนำไปส่งครูผู้สอนในระบบ <strong>D-Classroom</strong>
            </div>
          </div>

          {/* Re-test Lock Notice */}
          <div className="flex items-center gap-2 text-xs text-[#6E6E73]">
            <Lock className="h-3.5 w-3.5 shrink-0" />
            <span>
              สิทธิ์การทำข้อสอบเก็บคะแนนรอบนี้ถูกบันทึกแล้ว
              หากต้องการทำแบบทดสอบซ้ำจะต้องกลับไปเข้าเรียนในหัวข้อนี้ใหม่อีกครั้ง
            </span>
          </div>
        </div>
      </section>

      {/* Bottom Action Buttons (with ample safe-area clearance) */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            playClickSound();
            onOpenFlashCards();
          }}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#D2D2D7] bg-white px-4 py-2.5 text-sm font-medium text-[#1D1D1F] transition hover:bg-[#F5F5F7]"
        >
          <Layers className="h-4 w-4 text-[#0071E3]" />
          <span>Flash Card - ทบทวนเนื้อหา</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playClickSound();
            onBackToHub();
          }}
          className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0071E3] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0077ED] sm:flex-none"
        >
          <Home className="h-4 w-4" />
          <span>ย้อนกลับไปยังหน้าสาขาบทเรียนหลัก</span>
        </button>
      </div>
    </main>
  );
}
