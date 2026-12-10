import { useState } from 'react';
import { DiagramId } from '../types';
import { playClickSound } from '../utils/sound';

interface DiagramProps {
  diagramId: DiagramId;
}

export function HistoricalDiagram({ diagramId }: DiagramProps) {
  switch (diagramId) {
    case 'historical-reconstruction':
      return <ReconstructionModel />;
    case 'five-steps-flow':
      return <FiveStepsFlowModel />;
    case 'criticism-lab':
      return <CriticismComparisonLab />;
    case 'evidence-taxonomy':
      return <EvidenceShowcaseModel />;
    case 'evidence-loss-and-perspective':
      return <EvidenceLossAndPerspectiveModel />;
    case 'repositories-map':
      return <RepositoriesInteractiveModel />;
    case 'rama6-project-blueprint':
      return <Rama6CulturalModel />;
    default:
      return null;
  }
}

/** 1. แบบจำลองการฟื้นอดีตและการประยุกต์ใช้ตรวจสอบข่าวสาร */
function ReconstructionModel() {
  const [selectedPiece, setSelectedPiece] = useState<number>(0);
  const pieces = [
    {
      label: 'หลักฐานลายลักษณ์อักษร',
      detail: 'จารึก พงศาวดาร จดหมายเหตุ และเอกสารราชการที่บันทึกเรื่องราวของมนุษย์ในอดีตไว้เป็นตัวอักษร',
      role: 'โครงสร้างหลักของการสืบค้น',
    },
    {
      label: 'หลักฐานโสตทัศน์และภาพถ่าย',
      detail: 'ภาพถ่ายเหตุการณ์ ภาพยนตร์ แถบบันทึกเสียง และวีดิทัศน์ที่บันทึกสภาพสังคมและเหตุการณ์ร่วมสมัย',
      role: 'เสริมความชัดเจนและหลักฐานเชิงประจักษ์',
    },
    {
      label: 'หลักฐานทางโบราณคดี',
      detail: 'โบราณสถาน โบราณวัตถุ เครื่องมือเครื่องใช้ และโครงกระดูก เช่น แหล่งโบราณคดีบ้านเชียง จังหวัดอุดรธานี',
      role: 'ยืนยันวิถีชีวิตก่อนและหลังมีตัวอักษร',
    },
    {
      label: 'กระบวนการตรวจสอบอย่างเป็นระบบ',
      detail: 'การคัดกรอง ตรวจสอบความน่าเชื่อถือ ไม่ลำเอียง และปราศจากอคติทั้งในการศึกษาอดีตและข่าวสารปัจจุบัน',
      role: 'หัวใจของความน่าเชื่อถือ',
    },
  ];

  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[#0071E3]">แบบจำลองเชิงโต้ตอบ</p>
          <h4 className="font-display text-base font-semibold text-[#1D1D1F]">
            จิ๊กซอว์การจำลองอดีตให้ใกล้เคียงความจริงมากที่สุด
          </h4>
        </div>
        <span className="text-xs text-[#6E6E73]">คลิกที่องค์ประกอบเพื่อดูรายละเอียด</span>
      </div>

      <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <svg
            viewBox="0 0 520 260"
            className="w-full rounded-xl bg-[#F5F5F7] p-2"
            role="img"
            aria-label="แบบจำลองการประกอบหลักฐานทางประวัติศาสตร์เพื่อฟื้นอดีต"
          >
            {/* Central Historical Truth Circle */}
            <circle cx="260" cy="130" r="56" fill="#FFFFFF" stroke="#0071E3" strokeWidth="2" />
            <text x="260" y="122" textAnchor="middle" fill="#1D1D1F" fontSize="14" fontWeight="600">
              ภาพอดีตที่
            </text>
            <text x="260" y="142" textAnchor="middle" fill="#0071E3" fontSize="14" fontWeight="600">
              น่าเชื่อถือ
            </text>

            {/* Connecting Lines */}
            <line x1="128" y1="68" x2="214" y2="104" stroke="#C7C7CC" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="392" y1="68" x2="306" y2="104" stroke="#C7C7CC" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="128" y1="192" x2="214" y2="156" stroke="#C7C7CC" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="392" y1="192" x2="306" y2="156" stroke="#C7C7CC" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* 4 Interactive Nodes */}
            {[
              { x: 24, y: 30, title: '1. ลายลักษณ์อักษร', sub: 'จารึก · พงศาวดาร' },
              { x: 326, y: 30, title: '2. โสตทัศน์', sub: 'ภาพถ่าย · วีดิทัศน์' },
              { x: 24, y: 170, title: '3. โบราณคดี', sub: 'โบราณวัตถุ · สถาน' },
              { x: 326, y: 170, title: '4. วิธีการตรวจสอบ', sub: 'รอบคอบ · ไร้อคติ' },
            ].map((node, idx) => {
              const active = selectedPiece === idx;
              return (
                <g
                  key={node.title}
                  onClick={() => {
                    playClickSound();
                    setSelectedPiece(idx);
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width="170"
                    height="60"
                    rx="14"
                    fill={active ? '#0071E3' : '#FFFFFF'}
                    stroke={active ? '#0071E3' : '#D2D2D7'}
                    strokeWidth="1.5"
                  />
                  <text
                    x={node.x + 85}
                    y={node.y + 26}
                    textAnchor="middle"
                    fill={active ? '#FFFFFF' : '#1D1D1F'}
                    fontSize="13"
                    fontWeight="600"
                  >
                    {node.title}
                  </text>
                  <text
                    x={node.x + 85}
                    y={node.y + 45}
                    textAnchor="middle"
                    fill={active ? '#E5F1FF' : '#6E6E73'}
                    fontSize="11"
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="space-y-3 rounded-xl bg-[#F5F5F7] p-4 lg:col-span-5">
          <div className="text-xs font-medium text-[#0071E3]">
            องค์ประกอบที่ {selectedPiece + 1} / 4
          </div>
          <h5 className="font-display text-base font-semibold text-[#1D1D1F]">
            {pieces[selectedPiece].label}
          </h5>
          <p className="text-sm leading-relaxed text-[#424245]">
            {pieces[selectedPiece].detail}
          </p>
          <div className="border-t border-[#E5E5EA] pt-2.5 text-xs text-[#6E6E73]">
            บทบาทสำคัญ: <span className="font-medium text-[#1D1D1F]">{pieces[selectedPiece].role}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 2. แบบจำลอง 5 ขั้นตอนของวิธีการทางประวัติศาสตร์ */
function FiveStepsFlowModel() {
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    {
      num: 'ขั้นที่ 1',
      title: 'กำหนดเป้าหมาย/ประเด็นคำถาม',
      desc: 'เริ่มจากความสงสัย อยากรู้ ตั้งหัวข้อให้ชัดว่าเกิดเหตุการณ์อะไร ช่วงเวลาใด สมัยใด และเพราะเหตุใด (เริ่มจากกว้างแล้วจำกัดให้แคบลง)',
    },
    {
      num: 'ขั้นที่ 2',
      title: 'ค้นหาและรวบรวมหลักฐาน',
      desc: 'สืบค้นทั้งหลักฐานชั้นต้น (ปฐมภูมิ: ร่วมสมัยกับเหตุการณ์) และหลักฐานชั้นรอง (ทุติยภูมิ: เรียบเรียงภายหลัง)',
    },
    {
      num: 'ขั้นที่ 3',
      title: 'วิเคราะห์หลักฐาน (วิพากษ์วิธี)',
      desc: 'ตรวจสอบความแท้จริงและคุณค่าของหลักฐานด้วยวิพากษ์วิธีภายนอก (วัสดุ/รูปแบบ) และวิพากษ์วิธีภายใน (เนื้อหา/อคติผู้เขียน)',
    },
    {
      num: 'ขั้นที่ 4',
      title: 'สรุปข้อเท็จจริงเพื่อตอบคำถาม',
      desc: 'คัดสรรข้อเท็จจริงที่ผ่านการตรวจสอบแล้วมาเรียบเรียงอย่างเป็นกลาง ตามบริบทของช่วงเวลา ไม่ตัดสินคนอดีตด้วยค่านิยมปัจจุบัน',
    },
    {
      num: 'ขั้นที่ 5',
      title: 'นำเสนออย่างสมเหตุสมผล',
      desc: 'ถ่ายทอดเรื่องราวอย่างต่อเนื่อง มีเหตุผล อ้างอิงหลักฐานชัดเจน ใช้ภาษาเข้าใจง่าย และเลือกใช้สื่อเทคโนโลยีช่วยนำเสนอ',
    },
  ];

  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[#0071E3]">แผนภาพลำดับขั้น</p>
          <h4 className="font-display text-base font-semibold text-[#1D1D1F]">
            กระบวนการวิธีการทางประวัติศาสตร์ 5 ขั้นตอน
          </h4>
        </div>
        <span className="text-xs text-[#6E6E73]">กดเลือกแต่ละขั้นเพื่อสำรวจรายละเอียด</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {steps.map((s, idx) => (
          <button
            key={s.num}
            type="button"
            onClick={() => {
              playClickSound();
              setActiveStep(idx);
            }}
            className={`min-h-[42px] flex-1 basis-[140px] rounded-xl border px-3 py-2 text-left transition-all ${
              activeStep === idx
                ? 'border-[#0071E3] bg-[#0071E3] text-white shadow-sm'
                : 'border-[#E5E5EA] bg-[#F5F5F7] text-[#1D1D1F] hover:border-[#C7C7CC]'
            }`}
          >
            <div className={`text-[11px] font-medium ${activeStep === idx ? 'text-white/80' : 'text-[#6E6E73]'}`}>
              {s.num}
            </div>
            <div className="mt-0.5 text-xs font-semibold leading-snug">{s.title}</div>
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-[#F5F5F7] p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#0071E3]">{steps[activeStep].num}</span>
          <span className="tabular-nums text-xs text-[#6E6E73]">{activeStep + 1} / 5</span>
        </div>
        <h5 className="mt-1 font-display text-base font-semibold text-[#1D1D1F]">
          {steps[activeStep].title}
        </h5>
        <p className="mt-1.5 text-sm leading-relaxed text-[#424245]">{steps[activeStep].desc}</p>
      </div>
    </div>
  );
}

/** 2.3 ห้องทดลองวิพากษ์วิธีภายนอกและภายใน */
function CriticismComparisonLab() {
  const [selectedSample, setSelectedSample] = useState<'samut' | 'western' | 'typewriter'>('samut');

  const samples = {
    samut: {
      title: 'สมุดไทย (สมุดข่อย / สมุดกระดาษสา)',
      era: 'ใช้มาแต่โบราณจนถึงรัตนโกสินทร์ตอนต้น',
      verdict: 'สอดคล้องกับยุคสมัย',
      note: 'เอกสารสมัยอยุธยาหรือรัชกาลที่ 1–2 หากบันทึกบนสมุดไทยถือว่าสอดคล้องกับวัสดุในยุคนั้น (ต้องตรวจลายมือและเนื้อหาต่อด้วยวิพากษ์วิธีภายใน)',
    },
    western: {
      title: 'กระดาษฝรั่ง (สมุดฝรั่ง)',
      era: 'เริ่มเข้ามาในสมัยรัชกาลที่ 3 และใช้แพร่หลายในสมัยรัชกาลที่ 5',
      verdict: 'ระวัง! หากอ้างว่าเป็นของสมัยรัชกาลที่ 1',
      note: 'หากพบเอกสารอ้างว่าเป็นของสมัยอยุธยาหรือรัตนโกสินทร์ตอนต้น แต่เขียนบนกระดาษฝรั่ง ให้สงสัยไว้ก่อนว่าเป็นหลักฐานที่ทำขึ้นภายหลังหรือปลอมแปลง',
    },
    typewriter: {
      title: 'เอกสารพิมพ์ดีดภาษาไทย',
      era: 'ทางราชการเริ่มใช้ช่วงกลางรัชกาลที่ 5',
      verdict: 'ระวัง! หากอ้างว่าเป็นของสมัยรัชกาลที่ 3',
      note: 'หากพบเอกสารราชการอ้างว่าเป็นสมัยพระบาทสมเด็จพระนั่งเกล้าเจ้าอยู่หัว (ร.3) แต่พิมพ์ด้วยเครื่องพิมพ์ดีด ย่อมขัดแย้งกับข้อเท็จจริงทางประวัติศาสตร์',
    },
  };

  const current = samples[selectedSample];

  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6">
      <div className="mb-3">
        <p className="text-xs font-medium text-[#0071E3]">ห้องฝึกวิพากษ์วิธีภายนอก (จำลองการตรวจสอบวัสดุ)</p>
        <h4 className="font-display text-base font-semibold text-[#1D1D1F]">
          ทดลองตรวจสอบยุคสมัยของวัสดุเอกสารไทย
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { key: 'samut' as const, label: 'สมุดไทย (สมุดข่อย)' },
          { key: 'western' as const, label: 'กระดาษฝรั่ง (สมัย ร.3)' },
          { key: 'typewriter' as const, label: 'ตัวพิมพ์ดีด (กลางสมัย ร.5)' },
        ].map((btn) => (
          <button
            key={btn.key}
            type="button"
            onClick={() => {
              playClickSound();
              setSelectedSample(btn.key);
            }}
            className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              selectedSample === btn.key
                ? 'bg-[#1D1D1F] text-white'
                : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 rounded-xl bg-[#F5F5F7] p-4 sm:grid-cols-12 sm:items-center">
        <div className="sm:col-span-4">
          <svg viewBox="0 0 180 120" className="w-full rounded-lg bg-white p-2" aria-hidden="true">
            {selectedSample === 'samut' && (
              <g>
                <rect x="20" y="25" width="140" height="70" rx="4" fill="#2C2C2E" />
                <path d="M25 25 L55 95 M70 25 L100 95 M115 25 L145 95" stroke="#D1A954" strokeWidth="1.5" opacity="0.6" />
                <text x="90" y="64" textAnchor="middle" fill="#F5F5F7" fontSize="11" fontWeight="600">
                  สมุดไทยดำ / ขาว
                </text>
              </g>
            )}
            {selectedSample === 'western' && (
              <g>
                <rect x="35" y="15" width="110" height="90" rx="4" fill="#FFFDF7" stroke="#D2D2D7" strokeWidth="1.5" />
                <line x1="50" y1="36" x2="130" y2="36" stroke="#0071E3" strokeWidth="1.5" opacity="0.5" />
                <line x1="50" y1="52" x2="130" y2="52" stroke="#C7C7CC" strokeWidth="1.5" />
                <line x1="50" y1="68" x2="115" y2="68" stroke="#C7C7CC" strokeWidth="1.5" />
                <text x="90" y="92" textAnchor="middle" fill="#1D1D1F" fontSize="10" fontWeight="600">
                  กระดาษฝรั่ง (เริ่มสมัย ร.3)
                </text>
              </g>
            )}
            {selectedSample === 'typewriter' && (
              <g>
                <rect x="32" y="22" width="116" height="58" rx="4" fill="#FFFFFF" stroke="#8E8E93" strokeWidth="1.5" />
                <rect x="24" y="72" width="132" height="32" rx="6" fill="#3A3A3C" />
                <circle cx="52" cy="88" r="4" fill="#E5E5EA" />
                <circle cx="70" cy="88" r="4" fill="#E5E5EA" />
                <circle cx="88" cy="88" r="4" fill="#E5E5EA" />
                <circle cx="106" cy="88" r="4" fill="#E5E5EA" />
                <circle cx="124" cy="88" r="4" fill="#E5E5EA" />
                <text x="90" y="54" textAnchor="middle" fill="#1D1D1F" fontSize="10" fontWeight="600">
                  พิมพ์ดีด (กลางสมัย ร.5)
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="space-y-1.5 sm:col-span-8">
          <div className="text-xs font-semibold text-[#0071E3]">{current.verdict}</div>
          <h5 className="font-display text-base font-semibold text-[#1D1D1F]">{current.title}</h5>
          <p className="text-xs text-[#6E6E73]">ช่วงเวลาที่ปรากฏ: {current.era}</p>
          <p className="text-sm leading-relaxed text-[#424245]">{current.note}</p>
        </div>
      </div>
    </div>
  );
}

/** 3.1 แบบจำลองลักษณะหลักฐานทางประวัติศาสตร์ไทย */
function EvidenceShowcaseModel() {
  const [category, setCategory] = useState<'written' | 'nonwritten'>('written');

  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#0071E3]">แบบจำลองจำแนกประเภท</p>
          <h4 className="font-display text-base font-semibold text-[#1D1D1F]">
            แผนผังลักษณะหลักฐานทางประวัติศาสตร์ไทย
          </h4>
        </div>
        <div className="flex rounded-lg bg-[#F5F5F7] p-1">
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setCategory('written');
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              category === 'written' ? 'bg-white text-[#1D1D1F] shadow-sm' : 'text-[#6E6E73]'
            }`}
          >
            หลักฐานลายลักษณ์อักษร
          </button>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setCategory('nonwritten');
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              category === 'nonwritten' ? 'bg-white text-[#1D1D1F] shadow-sm' : 'text-[#6E6E73]'
            }`}
          >
            ไม่เป็นลายลักษณ์อักษร
          </button>
        </div>
      </div>

      {category === 'written' ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: '1. จารึก', ex: 'ศิลาจารึก, จารึกลานทอง (วัดมหาธาตุ เพชรบูรณ์ อายุกว่า 600 ปี), จารึกวัดโพธิ์ร้าง ภาษามอญโบราณ' },
            { name: '2. พระราชพงศาวดาร', ex: 'ฉบับหลวงประเสริฐอักษรนิติ์ (เก่าแก่ที่สุด), ฉบับบริติชมิวเซียม, ฉบับพระราชหัตถเลขา (ร.4)' },
            { name: '3. ตำนาน', ex: 'มูลศาสนา, จามเทวีวงศ์, อุรังคธาตุ, ชินกาลมาลีปกรณ์, ตำนานพื้นเมืองเชียงใหม่' },
            { name: '4. เอกสารส่วนบุคคล', ex: 'จดหมายเหตุพระราชกิจรายวัน ร.5, จดหมายเหตุความทรงจำกรมหลวงนรินทรเทวี, บันทึกพระยาทรงสุรเดช' },
            { name: '5. หนังสือราชการ', ex: 'หมายรับสั่ง, หนังสือสั่งราชการ (เช่น พระราชหัตถเลขา ร.5 ถึงกระทรวงมหาดไทย), รายงานประชุม' },
            { name: '6. บันทึกชาวต่างชาติ', ex: 'จดหมายเหตุลาลูแบร์ (สมัยพระนารายณ์), บันทึกบาทหลวงปาลเลอกัวซ์ (สมัย ร.3–ร.4)' },
          ].map((item) => (
            <div key={item.name} className="rounded-xl bg-[#F5F5F7] p-3.5">
              <div className="text-sm font-semibold text-[#1D1D1F]">{item.name}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#424245]">{item.ex}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-[#F5F5F7] p-4">
            <svg viewBox="0 0 220 110" className="mb-3 w-full rounded-lg bg-white p-2" aria-hidden="true">
              {/* Stylized Sukhothai Chedi + Ban Chiang Pot */}
              <path d="M55 90 L75 35 L95 90 Z" fill="#C79F59" opacity="0.85" />
              <rect x="45" y="90" width="60" height="10" rx="2" fill="#8C6D3F" />
              <ellipse cx="155" cy="70" rx="22" ry="24" fill="#D98A6C" />
              <path d="M140 48 Q155 40 170 48" stroke="#8C4A32" strokeWidth="3" fill="none" />
              <path d="M138 66 Q155 76 172 66" stroke="#8C4A32" strokeWidth="2" fill="none" />
            </svg>
            <div className="text-sm font-semibold text-[#1D1D1F]">โบราณสถานและโบราณวัตถุ</div>
            <p className="mt-1 text-xs leading-relaxed text-[#424245]">
              วัดมหาธาตุ จ.สุโขทัย, เทวรูปสุริยเทพ เมืองโบราณศรีเทพ จ.เพชรบูรณ์, โครงกระดูกหนองราชวัตร จ.สุพรรณบุรี, ภาชนะบ้านเชียง จ.อุดรธานี
            </p>
          </div>
          <div className="rounded-xl bg-[#F5F5F7] p-4">
            <svg viewBox="0 0 220 110" className="mb-3 w-full rounded-lg bg-white p-2" aria-hidden="true">
              {/* Camera & Film Reel */}
              <rect x="40" y="34" width="76" height="52" rx="8" fill="#1D1D1F" />
              <circle cx="78" cy="60" r="15" fill="#0071E3" />
              <circle cx="78" cy="60" r="7" fill="#FFFFFF" />
              <rect x="132" y="38" width="54" height="44" rx="6" fill="#E5E5EA" stroke="#8E8E93" />
              <polygon points="154,50 154,70 170,60" fill="#1D1D1F" />
            </svg>
            <div className="text-sm font-semibold text-[#1D1D1F]">หลักฐานโสตทัศน์สมัยใหม่</div>
            <p className="mt-1 text-xs leading-relaxed text-[#424245]">
              ภาพถ่ายเหตุการณ์ แถบบันทึกเสียง วีดิทัศน์ และรายงานข่าวของสื่อมวลชน ซึ่งบันทึกภาพและเสียงเหตุการณ์จริงไว้อย่างละเอียด
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/** 3.2 แบบจำลองความสำคัญของหลักฐานและการตีความมุมมองต่างชาติ */
function EvidenceLossAndPerspectiveModel() {
  const [perspective, setPerspective] = useState<'thai' | 'foreign'>('thai');

  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[#0071E3]">แบบจำลองเปรียบเทียบมุมมอง</p>
          <h4 className="font-display text-base font-semibold text-[#1D1D1F]">
            การมองเหตุการณ์เดียวกันผ่านมุมมองหลักฐานไทย vs ชาวต่างชาติ
          </h4>
        </div>
        <div className="flex rounded-lg bg-[#F5F5F7] p-1">
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setPerspective('thai');
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              perspective === 'thai' ? 'bg-white text-[#1D1D1F] shadow-sm' : 'text-[#6E6E73]'
            }`}
          >
            มุมมองหลักฐานไทย
          </button>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setPerspective('foreign');
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              perspective === 'foreign' ? 'bg-white text-[#1D1D1F] shadow-sm' : 'text-[#6E6E73]'
            }`}
          >
            มุมมองบันทึกต่างชาติ
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#F5F5F7] p-4">
        {perspective === 'thai' ? (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#0071E3]">เข้าใจบริบทวัฒนธรรมท้องถิ่น</div>
            <p className="text-sm leading-relaxed text-[#424245]">
              หลักฐานไทยสะท้อนค่านิยม จารีตประเพณี และโลกทัศน์ของคนไทยโดยตรง เช่น พระราชพิธีกระบวนพยุหยาตราทางชลมารค หรือพระราชกำหนดกฎหมาย แต่ไทยมักมีหลักฐานลายลักษณ์อักษรน้อยกว่าชาติอื่นเพราะไม่นิยมจดบันทึก อากาศร้อนชื้น และภัยสงคราม
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#0071E3]">ละเอียดในด้านการค้า-สังคม แต่มีอคติทางวัฒนธรรมได้</div>
            <p className="text-sm leading-relaxed text-[#424245]">
              บันทึกชาวต่างชาติ เช่น หนังสือ Voyage de Siam ของบาทหลวงตาชาร์ด หรือจดหมายเหตุลาลูแบร์ ให้รายละเอียดที่เอกสารไทยไม่บันทึกไว้ แต่ต้องระวังว่าชาวต่างชาติมีศาสนาและวัฒนธรรมต่างจากคนไทย จึงอาจมองธรรมเนียมปกติของไทยเป็นเรื่องแปลกหรือเรื่องไม่ดีได้
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/** 3.3 แหล่งรวบรวมหลักฐานทางประวัติศาสตร์ไทย */
function RepositoriesInteractiveModel() {
  const [selectedRepo, setSelectedRepo] = useState(0);
  const repos = [
    {
      name: 'สำนักหอจดหมายเหตุแห่งชาติ',
      stored: 'เอกสารตัวเขียนสมุดฝรั่ง (ตั้งแต่สมัย ร.5 เป็นต้นมา) ภาพถ่ายเก่า และเอกสารโสตทัศน์จดหมายเหตุ',
      tip: 'เหมาะสำหรับการค้นคว้าประวัติศาสตร์ไทยสมัยใหม่ เอกสารราชการ และภาพถ่ายเก่า',
    },
    {
      name: 'สำนักหอสมุดแห่งชาติ',
      stored: 'เอกสารตัวเขียนที่เป็นสมุดไทย หนังสือใบลาน ตำนาน พงศาวดาร รวมถึงไมโครฟิล์มสำเนาข้อความโบราณ',
      tip: 'สถาปนาขึ้นจากพระมหากรุณาธิคุณ ร.5 (12 ต.ค. 2448) เดิมชื่อหอพระสมุดวชิรญาณสำหรับพระนคร',
    },
    {
      name: 'พิพิธภัณฑสถานแห่งชาติ & หอสมุดมหาวิทยาลัย',
      stored: 'ศิลาจารึก โบราณวัตถุ ศิลปวัตถุ (พิพิธภัณฑ์) และหนังสือ/วิทยานิพนธ์วิจัยทางประวัติศาสตร์ (หอสมุดกลาง)',
      tip: 'เปิดให้ศึกษาทั้งในพื้นที่และหลายแห่งมีฐานข้อมูลออนไลน์ให้บริการ',
    },
    {
      name: 'หน่วยงานพิมพ์เผยแพร่หลักฐาน',
      stored: 'กรมศิลปากร, คณะกรรมการชำระประวัติศาสตร์ไทย, สมาคมประวัติศาสตร์ฯ, สำนักพิมพ์มหาวิทยาลัยและเอกชน',
      tip: 'ช่วยปริวรรต/ถอดอักษรโบราณเป็นภาษาปัจจุบันและจัดพิมพ์ให้ค้นคว้าได้สะดวก ลดความเสียหายแก่ต้นฉบับ',
    },
  ];

  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6">
      <div className="mb-4">
        <p className="text-xs font-medium text-[#0071E3]">แผนที่แหล่งข้อมูลสำคัญ</p>
        <h4 className="font-display text-base font-semibold text-[#1D1D1F]">
          เลือกแหล่งรวบรวมหลักฐานเพื่อดูประเภทเอกสารที่จัดเก็บ
        </h4>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {repos.map((r, i) => (
          <button
            key={r.name}
            type="button"
            onClick={() => {
              playClickSound();
              setSelectedRepo(i);
            }}
            className={`min-h-[48px] rounded-xl border p-3 text-left transition-all ${
              selectedRepo === i
                ? 'border-[#0071E3] bg-[#0071E3]/8 text-[#1D1D1F]'
                : 'border-[#E5E5EA] bg-[#F5F5F7] text-[#424245] hover:border-[#C7C7CC]'
            }`}
          >
            <div className="text-sm font-semibold">{r.name}</div>
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-[#F5F5F7] p-4">
        <h5 className="font-display text-sm font-semibold text-[#1D1D1F]">{repos[selectedRepo].name}</h5>
        <p className="mt-1.5 text-sm leading-relaxed text-[#424245]">
          <span className="font-medium text-[#1D1D1F]">หลักฐานที่จัดเก็บ: </span>
          {repos[selectedRepo].stored}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73]">{repos[selectedRepo].tip}</p>
      </div>
    </div>
  );
}

/** 4. แบบจำลององค์ความรู้ใหม่: การเปลี่ยนแปลงทางวัฒนธรรมสมัยรัชกาลที่ 6 */
function Rama6CulturalModel() {
  const [selectedAspect, setSelectedAspect] = useState(0);
  const aspects = [
    {
      title: 'นามสกุลและคำนำหน้าชื่อ',
      before: 'ยังไม่มีการใช้นามสกุลเป็นทางการ',
      after: 'ประกาศใช้นามสกุล และกำหนดคำนำหน้าชื่อ (นาย นาง นางสาว เด็กชาย เด็กหญิง) เพื่อความเป็นระเบียบสากล',
    },
    {
      title: 'การนับเวลาแบบสากล',
      before: 'นับวันใหม่เวลาย่ำรุ่ง',
      after: 'เปลี่ยนมานับวันใหม่ในเวลาเที่ยงคืน และใช้นาฬิกาเทียบเวลาแบบตะวันตก',
    },
    {
      title: 'การแต่งกายและทรงผมสตรี',
      before: 'นุ่งโจงกระเบน ไว้ผมทรงดอกกระทุ่ม',
      after: 'สตรีนิยมสวมเสื้อผ้านุ่งกระโปรง ไว้ผมบ๊อบ หรือดัดผมลอนแบบชาวตะวันตก',
    },
    {
      title: 'สโมสร กีฬา และสถาปัตยกรรม',
      before: 'มหรสพและกีฬาพื้นบ้านดั้งเดิม',
      after: 'เกิดสโมสร (Club) ละครพูด การเต้นรำ กีฬาตะวันตก (เทนนิส ฟุตบอล) และสถาปัตยกรรมตะวันตก เช่น พระราชวังพญาไท',
    },
  ];

  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6">
      <div className="mb-4">
        <p className="text-xs font-medium text-[#0071E3]">สรุปองค์ความรู้ใหม่จากโครงงาน</p>
        <h4 className="font-display text-base font-semibold text-[#1D1D1F]">
          การเปลี่ยนแปลงทางวัฒนธรรมในสมัยรัชกาลที่ 6 (อิทธิพลตะวันตก)
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {aspects.map((a, idx) => (
          <button
            key={a.title}
            type="button"
            onClick={() => {
              playClickSound();
              setSelectedAspect(idx);
            }}
            className={`min-h-[40px] rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
              selectedAspect === idx
                ? 'bg-[#0071E3] text-white'
                : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
            }`}
          >
            {a.title}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-[#F5F5F7] p-4">
          <div className="text-xs font-medium text-[#6E6E73]">รูปแบบเดิมก่อนเปลี่ยนแปลง</div>
          <p className="mt-1 text-sm leading-relaxed text-[#1D1D1F]">{aspects[selectedAspect].before}</p>
        </div>
        <div className="rounded-xl bg-[#0071E3]/8 p-4">
          <div className="text-xs font-semibold text-[#0071E3]">การเปลี่ยนแปลงสมัยรัชกาลที่ 6</div>
          <p className="mt-1 text-sm leading-relaxed text-[#1D1D1F]">{aspects[selectedAspect].after}</p>
        </div>
      </div>
    </div>
  );
}
