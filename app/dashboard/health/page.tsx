'use client';

import TopBar from '@/components/TopBar';
import HabitHealthLab from '@/components/health/HabitHealthLab';

export default function HealthPage() {
  return (
    <div>
      <TopBar title="Health & Habits" subtitle="ดูภาพรวมสุขภาพและนิสัยประจำวันให้ต่อเนื่องแบบเข้าใจง่าย" />
      <HabitHealthLab />
    </div>
  );
}
