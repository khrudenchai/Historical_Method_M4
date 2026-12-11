import React, { useState } from 'react';
import { ArrowRight, BookOpen, Compass } from 'lucide-react';
import { StudentProfile } from '../types';
import { playClickSound, resumeAudioContext } from '../utils/sound';

interface LoginViewProps {
  initialProfile: StudentProfile | null;
  onLogin: (profile: StudentProfile) => void;
}

export function LoginView({ initialProfile, onLogin }: LoginViewProps) {
  const [fullName, setFullName] = useState(initialProfile?.fullName ?? '');
  const [classroom, setClassroom] = useState(initialProfile?.classroom ?? '');
  const [studentNumber, setStudentNumber] = useState(initialProfile?.studentNumber ?? '');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await resumeAudioContext();
    playClickSound();

    const trimmedName = fullName.trim();
    const trimmedClass = classroom.trim();
    const trimmedNum = studentNumber.trim();

    if (!trimmedName || !trimmedClass || !trimmedNum) {
      setError('กรุณากรอกชื่อ-นามสกุล ชั้น และเลขที่ให้ครบถ้วนก่อนเข้าสู่บทเรียน');
      return;
    }

    onLogin({
      fullName: trimmedName,
      classroom: trimmedClass,
      studentNumber: trimmedNum,
    });
  };

  return (
    <main className="safe-top-pad safe-bottom-pad mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-5 sm:px-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left Column: Course Identity & Curriculum Overview */}
        <section className="flex flex-col justify-between rounded-3xl border border-[#E5E5EA] bg-white p-7 sm:p-10 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#6E6E73]">
              <span>รหัสวิชา ส30101</span>
              <span aria-hidden="true">·</span>
              <span>ระดับชั้นมัธยมศึกษาปีที่ 4</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">
              ประวัติศาสตร์ไทย
            </h1>
            <p className="mt-2 font-display text-lg font-medium text-[#0071E3] sm:text-xl">
              หน่วยการเรียนรู้ที่ 2 : การสร้างองค์ความรู้ใหม่ทางประวัติศาสตร์ไทย
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[#424245] sm:text-base">
              สื่อการเรียนการสอนเชิงโต้ตอบที่พาผู้เรียนศึกษาวิธีการทางประวัติศาสตร์อย่างเป็นขั้นตอน
              ฝึกวิเคราะห์หลักฐานไทยด้วยวิพากษ์วิธี ทบทวนด้วย Flash Card
              และประเมินผลตามจุดประสงค์การเรียนรู้ K-P-A
            </p>
          </div>

          {/* Clean architectural visual preview */}
          <div className="mt-8 rounded-2xl bg-[#F5F5F7] p-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#1D1D1F]">
              <Compass className="h-4 w-4 text-[#0071E3]" />
              <span>โครงสร้างบทเรียน 4 หัวข้อหลัก (6 หัวข้อย่อย)</span>
            </div>
            <div className="grid gap-2.5 text-xs text-[#424245] sm:grid-cols-2">
              <div className="rounded-xl bg-white p-3">
                <div className="font-semibold text-[#1D1D1F]">1. ความสำคัญและประโยชน์</div>
                <div className="mt-0.5 text-[#6E6E73]">ฟื้นอดีตและการรู้เท่าทันข่าวสาร</div>
              </div>
              <div className="rounded-xl bg-white p-3">
                <div className="font-semibold text-[#1D1D1F]">2. ขั้นตอนวิธีการทางประวัติศาสตร์</div>
                <div className="mt-0.5 text-[#6E6E73]">5 ขั้นตอน & วิพากษ์วิธีภายนอก-ภายใน</div>
              </div>
              <div className="rounded-xl bg-white p-3">
                <div className="font-semibold text-[#1D1D1F]">3. หลักฐานทางประวัติศาสตร์ไทย</div>
                <div className="mt-0.5 text-[#6E6E73]">3 หัวข้อ: ลักษณะ · ความสำคัญ · แหล่งเก็บ</div>
              </div>
              <div className="rounded-xl bg-white p-3">
                <div className="font-semibold text-[#1D1D1F]">4. โครงงานสมัยรัชกาลที่ 6</div>
                <div className="mt-0.5 text-[#6E6E73]">การเปลี่ยนแปลงวัฒนธรรมไทย</div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Student Login Form */}
        <section className="flex flex-col justify-center rounded-3xl border border-[#E5E5EA] bg-white p-7 sm:p-10 lg:col-span-5">
          <div className="mb-6">
            <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0071E3]/10 text-[#0071E3]">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#1D1D1F]">ลงชื่อเข้าสู่บทเรียน</h2>
            <p className="mt-1 text-sm text-[#6E6E73]">
              ข้อมูลของผู้เรียนจะแสดงบนการ์ดสรุปคะแนนสำหรับส่งงานใน D-Classroom
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-[#1D1D1F]">
                ชื่อ-นามสกุล
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="เช่น เด็กหญิง/นาย/นางสาว ใจดี รักเรียน"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#D2D2D7] bg-[#FBFBFD] px-3.5 py-2.5 text-sm text-[#1D1D1F] outline-none transition focus:border-[#0071E3] focus:bg-white focus:ring-2 focus:ring-[#0071E3]/15"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="classroom" className="block text-sm font-medium text-[#1D1D1F]">
                  ชั้น
                </label>
                <input
                  id="classroom"
                  type="text"
                  value={classroom}
                  onChange={(e) => {
                    setClassroom(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="เช่น ม.4/1"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#D2D2D7] bg-[#FBFBFD] px-3.5 py-2.5 text-sm text-[#1D1D1F] outline-none transition focus:border-[#0071E3] focus:bg-white focus:ring-2 focus:ring-[#0071E3]/15"
                />
              </div>

              <div>
                <label htmlFor="studentNumber" className="block text-sm font-medium text-[#1D1D1F]">
                  เลขที่
                </label>
                <input
                  id="studentNumber"
                  type="text"
                  inputMode="numeric"
                  value={studentNumber}
                  onChange={(e) => {
                    setStudentNumber(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="เช่น 15"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#D2D2D7] bg-[#FBFBFD] px-3.5 py-2.5 text-sm text-[#1D1D1F] outline-none transition focus:border-[#0071E3] focus:bg-white focus:ring-2 focus:ring-[#0071E3]/15"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-[#FF3B30]/10 px-3.5 py-2.5 text-xs font-medium text-[#D70015]">
                {error}
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0071E3] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0077ED] active:scale-[0.99]"
              >
                <span>เข้าสู่บทเรียน</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
