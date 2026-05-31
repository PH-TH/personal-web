'use client';
import TopBar from '@/components/TopBar';
import MoodJournalPage from '@/components/mood/MoodJournalPage';

export default function MoodPage() {
  return (
    <div>
      <TopBar title="Mood & Journal" subtitle="ติดตามอารมณ์ พลังงาน และบทเรียนในแต่ละวัน" />
      <MoodJournalPage />
    </div>
  );
}
