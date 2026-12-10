import { TopicModule } from '../types';
import { TOPICS_PART_1 } from './lessonsDataPart1';
import { TOPICS_PART_2 } from './lessonsDataPart2';

export const ALL_TOPICS: TopicModule[] = [...TOPICS_PART_1, ...TOPICS_PART_2];

export interface BranchSummary {
  id: '1' | '2' | '3' | '4';
  label: string;
  title: string;
  subtitle: string;
  topics: TopicModule[];
}

export const MAIN_BRANCHES: BranchSummary[] = [
  {
    id: '1',
    label: 'สาขาที่ 1',
    title: 'ความสำคัญและประโยชน์ของวิธีการทางประวัติศาสตร์',
    subtitle: 'การฟื้นอดีตอย่างมีระบบ และการนำไปประยุกต์ตรวจสอบข่าวสารในชีวิตประจำวัน',
    topics: ALL_TOPICS.filter((t) => t.parentBranchId === '1'),
  },
  {
    id: '2',
    label: 'สาขาที่ 2',
    title: 'ขั้นตอนของวิธีการทางประวัติศาสตร์',
    subtitle: '5 ขั้นตอนการสืบค้น การจำแนกหลักฐาน และวิพากษ์วิธีภายนอก-ภายใน',
    topics: ALL_TOPICS.filter((t) => t.parentBranchId === '2'),
  },
  {
    id: '3',
    label: 'สาขาที่ 3',
    title: 'หลักฐานทางประวัติศาสตร์ไทย',
    subtitle: 'แบ่งเป็น 3 สาขาย่อย: ลักษณะหลักฐาน (3.1), ความสำคัญ (3.2) และแหล่งรวบรวม (3.3)',
    topics: ALL_TOPICS.filter((t) => t.parentBranchId === '3'),
  },
  {
    id: '4',
    label: 'สาขาที่ 4',
    title: 'ตัวอย่างการสร้างองค์ความรู้ใหม่ : โครงงานสมัยรัชกาลที่ 6',
    subtitle: 'โครงงานประวัติศาสตร์ เรื่อง การเปลี่ยนแปลงทางวัฒนธรรมในสมัยรัชกาลที่ 6',
    topics: ALL_TOPICS.filter((t) => t.parentBranchId === '4'),
  },
];
