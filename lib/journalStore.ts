/* Local journal store — saves daily reflection entries to localStorage.
   Keyed by ISO-ish day key (e.g. "2025-05-20"). */

export interface JournalReflection {
  keepDoing: string;   // 1. สิ่งที่ฉันทำ "ถูก" (Keep Doing)
  fix: string;         // 2. สิ่งที่พลาด (Fix จริง ไม่โลกสวย)
  money: string;       // 3. Money & Growth Thinking
  oneBigMove: string;  // 4. One Big Move (โฟกัสของพรุ่งนี้)
  commitment: string;  // 5. Commitment (คำสั่งตัวเอง)
  gratitude: string;   // 6. Gratitude (แต่ต้องมีพลัง)
}

const KEY = 'alpha_journal_entries';

export function loadEntries(): Record<string, JournalReflection> {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveEntry(dayKey: string, entry: JournalReflection): void {
  if (typeof window === 'undefined') return;
  const all = loadEntries();
  all[dayKey] = entry;
  localStorage.setItem(KEY, JSON.stringify(all));
}

export function getEntry(dayKey: string): JournalReflection | undefined {
  return loadEntries()[dayKey];
}

export function deleteEntry(dayKey: string): void {
  if (typeof window === 'undefined') return;
  const all = loadEntries();
  delete all[dayKey];
  localStorage.setItem(KEY, JSON.stringify(all));
}

export const EMPTY_REFLECTION: JournalReflection = {
  keepDoing: '', fix: '', money: '', oneBigMove: '', commitment: '', gratitude: '',
};

export const REFLECTION_SECTIONS: {
  key: keyof JournalReflection;
  emoji: string;
  title: string;
  hint: string;
  placeholder: string;
}[] = [
  {
    key: 'keepDoing', emoji: '✅', title: 'สิ่งที่ฉันทำ "ถูก" (Keep Doing)',
    hint: 'วันนี้มีอะไรที่ทำแล้วดี → ต้องทำต่อ',
    placeholder: 'List สิ่งที่ทำได้ดีวันนี้...',
  },
  {
    key: 'fix', emoji: '❌', title: 'สิ่งที่พลาด (Fix จริง ไม่โลกสวย)',
    hint: 'วันนี้พลาดอะไร · พลาดเพราะอะไร (ระบบ/อารมณ์/ขี้เกียจ) · วิธีแก้ "พรุ่งนี้"',
    placeholder: 'เขียนแบบตรงๆ ไม่โลกสวย...',
  },
  {
    key: 'money', emoji: '💰', title: 'Money & Growth Thinking',
    hint: 'วันนี้ "เข้าใกล้เงิน" ยังไง · Skill ไหนพัฒนา 1% · ถ้าทำต่อ 30 วันจะเกิดอะไร',
    placeholder: 'ช่องว่างสำหรับเขียนถึงข้อคิดและบทเรียนที่ได้รับ...',
  },
  {
    key: 'oneBigMove', emoji: '🍀', title: 'One Big Move (โฟกัสของพรุ่งนี้)',
    hint: 'พรุ่งนี้ "สิ่งเดียว" ที่ต้องทำให้ได้ · ถ้าทำได้ = วันนั้นชนะทันที',
    placeholder: 'สิ่งเดียวที่ต้องโฟกัสพรุ่งนี้...',
  },
  {
    key: 'commitment', emoji: '🔒', title: 'Commitment (คำสั่งตัวเอง)',
    hint: 'พรุ่งนี้ฉันจะ ___ (ชัดเจน วัดผลได้) · ถ้าไม่ทำ = ฉันกำลังหนีความสำเร็จของตัวเอง',
    placeholder: 'พรุ่งนี้ฉันจะ...',
  },
  {
    key: 'gratitude', emoji: '🙏', title: 'Gratitude (แต่ต้องมีพลัง)',
    hint: 'วันนี้ขอบคุณอะไร 3 อย่าง · อย่างน้อย 1 อย่างต้องเกี่ยวกับ "ตัวเอง"',
    placeholder: 'ขอบคุณ 3 อย่าง...',
  },
];
