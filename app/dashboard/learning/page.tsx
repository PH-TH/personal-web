'use client';

import { useState } from 'react';
import TopBar from '@/components/TopBar';
import {
  BookOpen, Trophy, Clock, Flame, Target, TrendingUp,
  Search, Plus, Play, Code2, Bookmark, FileText, Video,
  Link as LinkIcon, FileQuestion, Calendar, ChevronRight,
  CheckCircle2, Circle, Award,
  Brain, Coffee, Sparkles, Zap,
  Download, Upload, Eye, Edit3, Save, Filter,
} from 'lucide-react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

// ── Tabs ──────────────────────────────────────────────────────────────
const TABS = [
  'Overall', 'Skill Roadmap', 'Courses', 'Course Builder',
  'Practice Lab', 'Resource Inbox', 'Schedule Planner',
  'Exams & Certificates', 'Review & Portfolio',
] as const;
type LearningTab = (typeof TABS)[number];

// ── Mock data ─────────────────────────────────────────────────────────
const KPI = [
  { label: 'Learning Score',  value: '87',   sub: '+5 vs last week',  icon: Trophy,     tone: 'from-violet-400 to-purple-500' },
  { label: 'Active Courses',  value: '4',    sub: '2 due this week',  icon: BookOpen,   tone: 'from-emerald-400 to-teal-500' },
  { label: 'Hours This Week', value: '12.4', sub: 'Goal 15h',         icon: Clock,      tone: 'from-sky-400 to-blue-500' },
  { label: 'Day Streak',      value: '24',   sub: 'Personal best!',   icon: Flame,      tone: 'from-orange-400 to-pink-500' },
  { label: 'Avg Mastery',     value: '68%',  sub: '+3% vs last',      icon: Target,     tone: 'from-rose-400 to-fuchsia-500' },
  { label: 'Goal Progress',   value: '62%',  sub: 'Q2 target',        icon: TrendingUp, tone: 'from-amber-400 to-orange-500' },
];

const TODAY_PLAN = [
  { time: '09:00', title: 'English Grammar Essentials',  duration: '30m', cat: 'Language',  done: true,  color: 'purple' },
  { time: '10:30', title: 'AI Foundations · Module 4',   duration: '45m', cat: 'AI',        done: true,  color: 'sky' },
  { time: '13:00', title: 'React Basics — Components',   duration: '60m', cat: 'Coding',    done: false, color: 'emerald' },
  { time: '15:00', title: 'Data Structures Practice',    duration: '40m', cat: 'CS',        done: false, color: 'orange' },
  { time: '17:00', title: 'Investing 101 — Risk',        duration: '30m', cat: 'Finance',   done: false, color: 'rose' },
];

const ACTIVE_COURSES = [
  { name: 'English Mastery',     progress: 72, lessons: '24/33', tone: 'from-violet-400 to-purple-500', icon: '🎯' },
  { name: 'React / Web Dev',     progress: 58, lessons: '18/31', tone: 'from-emerald-400 to-teal-500', icon: '⚛️' },
  { name: 'AI Foundations',      progress: 84, lessons: '21/25', tone: 'from-sky-400 to-blue-500',     icon: '🤖' },
  { name: 'Investing & Risk',    progress: 41, lessons: '9/22',  tone: 'from-orange-400 to-rose-500',  icon: '📈' },
];

const MASTERY_DATA = [
  { month: 'Jan', score: 52 }, { month: 'Feb', score: 58 },
  { month: 'Mar', score: 61 }, { month: 'Apr', score: 64 },
  { month: 'May', score: 68 }, { month: 'Jun', score: 72 },
];

const PRODUCTIVE_HOURS = [
  { h: '06', v: 12 }, { h: '08', v: 28 }, { h: '10', v: 65 },
  { h: '12', v: 45 }, { h: '14', v: 72 }, { h: '16', v: 58 },
  { h: '18', v: 38 }, { h: '20', v: 22 },
];

const SKILL_RADAR = [
  { skill: 'English',   value: 78 },
  { skill: 'Coding',    value: 65 },
  { skill: 'AI',        value: 84 },
  { skill: 'Finance',   value: 41 },
  { skill: 'Habits',    value: 88 },
  { skill: 'Writing',   value: 72 },
];

const ROADMAP_SKILLS = [
  { name: 'English',         level: 'Foundation → Intermediate', progress: 78, color: 'purple',  next: 'IELTS Speaking · 7.0' },
  { name: 'AI',              level: 'Beginner → Practitioner',   progress: 84, color: 'sky',     next: 'LLM Fine-tuning' },
  { name: 'React / Web Dev', level: 'Junior → Mid',              progress: 58, color: 'emerald', next: 'Server Components' },
  { name: 'Time / Habits',   level: 'Habit Building',            progress: 88, color: 'rose',    next: '90-day streak' },
  { name: 'Investing',       level: 'Foundation',                progress: 41, color: 'orange',  next: 'Risk Management' },
];

const MILESTONES = [
  { date: '15 May', title: 'Complete React Module 4',         tag: 'Coding',  status: 'In progress' },
  { date: '22 May', title: 'IELTS Mock Test',                 tag: 'English', status: 'Pending' },
  { date: '30 May', title: 'AI Capstone — Build a Chatbot',   tag: 'AI',      status: 'Pending' },
  { date: '12 Jun', title: 'Investing Risk Assessment Quiz',  tag: 'Finance', status: 'Pending' },
];

const COURSES_LIST = [
  { name: 'English Mastery',     hours: 28, lessons: 33, level: 'Inter',   icon: '🎯', tone: 'from-violet-400 to-purple-500' },
  { name: 'AI Workflow Builder', hours: 17, lessons: 22, level: 'Adv',     icon: '🤖', tone: 'from-emerald-400 to-teal-500' },
  { name: 'React / Web Dev',     hours: 24, lessons: 31, level: 'Inter',   icon: '⚛️', tone: 'from-sky-400 to-indigo-500' },
  { name: 'Time / Habits Coach', hours: 9,  lessons: 14, level: 'Easy',    icon: '⏱️', tone: 'from-orange-400 to-pink-500' },
  { name: 'Knowledge Synthesis', hours: 12, lessons: 18, level: 'Adv',     icon: '🧠', tone: 'from-rose-400 to-fuchsia-500' },
];

const PROGRESS_OVER_TIME = [
  { d: '1',  v: 32 }, { d: '5',  v: 42 }, { d: '10', v: 51 },
  { d: '15', v: 58 }, { d: '20', v: 64 }, { d: '25', v: 68 }, { d: '30', v: 72 },
];

const MODULES_OUTLINE = [
  { name: 'Foundations of Habits',        time: '30m', items: 4 },
  { name: 'Designing Your Environment',   time: '45m', items: 5 },
  { name: 'Cue · Craving · Reward',       time: '35m', items: 3 },
  { name: 'Goal & Habit Mapping',         time: '40m', items: 6 },
  { name: 'Time Blocking Systems',        time: '50m', items: 5 },
  { name: 'Habit Tracking & Review',      time: '30m', items: 4 },
];

const PRACTICE_CARDS = [
  { name: 'English Speaking',        score: 92, icon: '🗣️', tone: 'from-violet-400 to-purple-500' },
  { name: 'AI Pickleball Challenge', score: 88, icon: '🤖', tone: 'from-emerald-400 to-teal-500' },
  { name: 'React Component Build',   score: 76, icon: '⚛️', tone: 'from-sky-400 to-blue-500' },
  { name: 'Data Cards Quiz',         score: 85, icon: '📊', tone: 'from-orange-400 to-rose-500' },
  { name: 'Investing Analysis',      score: 90, icon: '📈', tone: 'from-rose-400 to-pink-500' },
];

const RESOURCES = [
  { type: 'Articles', count: 128, icon: FileText,     tone: 'from-violet-400 to-purple-500' },
  { type: 'Videos',   count: 64,  icon: Video,        tone: 'from-emerald-400 to-teal-500' },
  { type: 'Links',    count: 212, icon: LinkIcon,     tone: 'from-sky-400 to-blue-500' },
  { type: 'Quotes',   count: 85,  icon: Bookmark,     tone: 'from-orange-400 to-pink-500' },
  { type: 'Quizzes',  count: 37,  icon: FileQuestion, tone: 'from-rose-400 to-fuchsia-500' },
];

const SAVED_RESOURCES = [
  { title: 'The Feynman Technique Explained',     tag: 'Learning Method', date: '2d ago' },
  { title: 'Spaced Repetition Research Overview', tag: 'Memory',          date: '4d ago' },
  { title: 'Cognitive Load & Focus',              tag: 'Productivity',    date: '1w ago' },
  { title: 'React Custom Hook Patterns',          tag: 'Coding',          date: '1w ago' },
  { title: 'Build a Lifetime Knowledge Base',     tag: 'Note-taking',     date: '2w ago' },
];

const EXAMS = [
  { name: 'IELTS Speaking',           date: '22 May', level: 'B2',          status: 'Upcoming' },
  { name: 'AWS Cloud Practitioner',   date: '5 Jun',  level: 'Foundation',  status: 'Studying' },
  { name: 'React Developer Cert',     date: '18 Jun', level: 'Inter',       status: 'Studying' },
  { name: 'Python Data Analysis',     date: '2 Jul',  level: 'Inter',       status: 'Pending' },
  { name: 'AI Engineering Track',     date: '15 Jul', level: 'Adv',         status: 'Pending' },
  { name: 'Personal Finance Quiz',    date: '28 Jul', level: 'Basic',       status: 'Pending' },
];

const CERTIFICATES = [
  { name: 'Python Basics',         issuer: 'CodeAcademy',  date: 'Apr 2026', color: 'violet'  },
  { name: 'AI Foundations',        issuer: 'OpenLearn',    date: 'Mar 2026', color: 'emerald' },
  { name: 'Web Development',       issuer: 'Frontend Pro', date: 'Feb 2026', color: 'sky'     },
  { name: 'Data Visualization',    issuer: 'DataCamp',     date: 'Jan 2026', color: 'rose'    },
];

const TONE_BG = {
  violet:  { bg: 'bg-violet-50',  text: 'text-violet-700',  bar: 'bg-violet-500'  },
  purple:  { bg: 'bg-purple-50',  text: 'text-purple-700',  bar: 'bg-purple-500'  },
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', bar: 'bg-emerald-500' },
  sky:     { bg: 'bg-sky-50',     text: 'text-sky-700',     bar: 'bg-sky-500'     },
  orange:  { bg: 'bg-orange-50',  text: 'text-orange-700',  bar: 'bg-orange-500'  },
  rose:    { bg: 'bg-rose-50',    text: 'text-rose-700',    bar: 'bg-rose-500'    },
} as const;
type ToneKey = keyof typeof TONE_BG;

// ─── Reusable card components ─────────────────────────────────────────
function KpiCard({ item }: { item: typeof KPI[number] }) {
  const Icon = item.icon;
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white border border-purple-100 p-4 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.tone}`} />
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">{item.label}</div>
          <div className="mt-2 stat-num text-3xl font-bold text-gray-900">{item.value}</div>
          <div className="text-[11px] text-gray-500 mt-1">{item.sub}</div>
        </div>
        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.tone} flex items-center justify-center`}>
          <Icon size={16} className="text-white" />
        </div>
      </div>
    </div>
  );
}

function SectionCard({ title, subtitle, action, children, className = '' }: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`bg-white rounded-2xl border border-purple-100 p-5 shadow-sm ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-gray-900 text-sm">{title}</h3>
          {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

// ─── Tab: Overall ─────────────────────────────────────────────────────
function OverallTab({ showToast }: { showToast: (msg: string) => void }) {
  const [planItems, setPlanItems] = useState(TODAY_PLAN);
  const toggle = (i: number) => {
    setPlanItems(p => p.map((item, idx) => idx === i ? { ...item, done: !item.done } : item));
    showToast('Task updated');
  };
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {KPI.map(k => <KpiCard key={k.label} item={k} />)}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <SectionCard
          title="Today Learning Plan"
          subtitle="May 19, 2026"
          action={
            <button onClick={() => showToast('Start session!')}
              className="text-xs px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-violet-500 text-white font-medium hover:opacity-90 transition">
              Start Session
            </button>
          }
        >
          <div className="space-y-2">
            {planItems.map((item, i) => {
              const tone = TONE_BG[item.color as ToneKey];
              return (
                <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${tone.bg} hover:shadow-sm transition`}>
                  <button onClick={() => toggle(i)}>
                    {item.done
                      ? <CheckCircle2 size={20} className={tone.text} />
                      : <Circle size={20} className="text-gray-300" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-medium ${item.done ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                      {item.title}
                    </div>
                    <div className="text-[11px] text-gray-500">{item.time} · {item.duration} · {item.cat}</div>
                  </div>
                  <Play size={14} className={tone.text} />
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
            <div className="text-xs text-gray-500">Total Time</div>
            <div className="text-sm font-bold text-purple-700 stat-num">3h 30m</div>
          </div>
        </SectionCard>

        <SectionCard title="Active Courses" subtitle="Continue where you left off"
          action={<button onClick={() => showToast('View all courses')} className="text-xs text-purple-600 font-medium hover:underline">View All</button>}
        >
          <div className="grid grid-cols-2 gap-3">
            {ACTIVE_COURSES.map(c => (
              <div key={c.name} className={`rounded-xl p-4 bg-gradient-to-br ${c.tone} text-white shadow-sm hover:shadow-md transition cursor-pointer`}
                onClick={() => showToast(`Resume ${c.name}`)}>
                <div className="text-2xl mb-2">{c.icon}</div>
                <div className="text-xs font-medium opacity-90">{c.name}</div>
                <div className="text-2xl font-bold stat-num mt-1">{c.progress}%</div>
                <div className="mt-2 w-full bg-white/30 rounded-full h-1">
                  <div className="bg-white h-1 rounded-full" style={{ width: `${c.progress}%` }} />
                </div>
                <div className="text-[10px] opacity-80 mt-1">{c.lessons} lessons</div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <SectionCard title="Mastery Progress" subtitle="Monthly average score">
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={MASTERY_DATA}>
              <defs>
                <linearGradient id="masterG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0e9ff" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} />
              <YAxis stroke="#94a3b8" fontSize={10} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <Area type="monotone" dataKey="score" stroke="#7c5cbf" strokeWidth={2.5} fill="url(#masterG)" />
            </AreaChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Most Productive Hours" subtitle="Average focus per hour">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={PRODUCTIVE_HOURS}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0e9ff" />
              <XAxis dataKey="h" stroke="#94a3b8" fontSize={10} />
              <YAxis stroke="#94a3b8" fontSize={10} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <Bar dataKey="v" fill="#a78bfa" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Certificate Status" subtitle="Recent achievements"
          action={<Award size={16} className="text-amber-500" />}>
          <div className="space-y-3">
            {CERTIFICATES.slice(0, 3).map(c => {
              const tone = TONE_BG[c.color as ToneKey];
              return (
                <div key={c.name} className={`flex items-center gap-3 p-2.5 rounded-lg ${tone.bg}`}>
                  <div className={`w-8 h-8 rounded-lg ${tone.bar} flex items-center justify-center`}>
                    <Award size={14} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-gray-800 truncate">{c.name}</div>
                    <div className="text-[10px] text-gray-500">{c.issuer} · {c.date}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

// ─── Tab: Skill Roadmap ───────────────────────────────────────────────
function SkillRoadmapTab({ showToast }: { showToast: (msg: string) => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: 'Current Skill Level', value: 'Lv. 18',  sub: 'Mastery growing', tone: 'from-violet-400 to-purple-500' },
          { label: 'Hours to Next Level', value: '18.5h',   sub: 'Almost there!',   tone: 'from-emerald-400 to-teal-500' },
          { label: 'Best Skill',          value: 'AI',      sub: '84% mastery',     tone: 'from-sky-400 to-blue-500' },
          { label: 'Weakest Skill',       value: 'Investing', sub: '41% mastery',   tone: 'from-orange-400 to-pink-500' },
          { label: 'Active Projects',     value: '5',       sub: 'In progress',     tone: 'from-rose-400 to-fuchsia-500' },
        ].map((k, i) => (
          <div key={i} className="relative overflow-hidden rounded-2xl bg-white border border-purple-100 p-4 shadow-sm">
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${k.tone}`} />
            <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">{k.label}</div>
            <div className="mt-2 stat-num text-2xl font-bold text-gray-900">{k.value}</div>
            <div className="text-[11px] text-gray-500 mt-1">{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Skill Roadmap Overview" subtitle="Track each skill journey from foundation to mastery" className="xl:col-span-2"
          action={
            <select className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white">
              <option>All Skills</option><option>Coding</option><option>Languages</option>
            </select>
          }
        >
          <div className="space-y-3">
            {ROADMAP_SKILLS.map(s => {
              const tone = TONE_BG[s.color as ToneKey];
              return (
                <div key={s.name} className={`p-3 rounded-xl ${tone.bg}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-semibold text-sm text-gray-800">{s.name}</div>
                      <div className="text-[11px] text-gray-500">{s.level}</div>
                    </div>
                    <div className={`text-xs font-bold ${tone.text} stat-num`}>{s.progress}%</div>
                  </div>
                  <div className="w-full bg-white/60 rounded-full h-1.5">
                    <div className={`${tone.bar} h-1.5 rounded-full transition-all`} style={{ width: `${s.progress}%` }} />
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="text-[11px] text-gray-600 flex items-center gap-1">
                      <Target size={11} /> Next: {s.next}
                    </div>
                    <button onClick={() => showToast(`Continue ${s.name}`)}
                      className={`text-[11px] ${tone.text} font-medium hover:underline`}>
                      Continue →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title="React / Web Dev" subtitle="Detail of focused skill">
          <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white mb-3">
            <div className="text-[11px] opacity-90">Focused Skill</div>
            <div className="font-bold text-lg">React / Web Dev</div>
            <div className="text-xs opacity-80 mt-1">3 modules, 9 lessons left</div>
          </div>
          <div className="space-y-2.5">
            {[
              { label: 'Foundation', val: 100 },
              { label: 'Practice',   val: 85  },
              { label: 'Projects',   val: 62  },
              { label: 'Advanced',   val: 28  },
            ].map(m => (
              <div key={m.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-700">{m.label}</span>
                  <span className="text-gray-500 stat-num">{m.val}%</span>
                </div>
                <div className="w-full bg-emerald-50 rounded-full h-1.5">
                  <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${m.val}%` }} />
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => showToast('Continue learning')}
            className="mt-4 w-full py-2 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white text-xs font-semibold hover:opacity-90">
            Continue Learning →
          </button>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SectionCard title="Skill Mastery Radar" subtitle="Multi-domain proficiency">
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={SKILL_RADAR}>
              <PolarGrid stroke="#e9d5ff" />
              <PolarAngleAxis dataKey="skill" fontSize={10} stroke="#64748b" />
              <PolarRadiusAxis stroke="#cbd5e1" fontSize={9} />
              <Radar dataKey="value" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.4} />
            </RadarChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Upcoming Milestones" subtitle="Goals to hit this quarter"
          action={<button className="text-xs text-purple-600 font-medium hover:underline">Add Milestone</button>}
        >
          <div className="space-y-2">
            {MILESTONES.map((m, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-purple-50/40 hover:bg-purple-50 transition">
                <div className="w-10 text-center">
                  <div className="text-[10px] text-gray-500 uppercase">{m.date.split(' ')[1]}</div>
                  <div className="text-base font-bold text-purple-700 stat-num">{m.date.split(' ')[0]}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-gray-800">{m.title}</div>
                  <div className="text-[10px] text-gray-500">{m.tag} · {m.status}</div>
                </div>
                <ChevronRight size={14} className="text-gray-400" />
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Focus Recommendations" subtitle="Smart suggestions based on your learning patterns">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { title: 'Improve Investing fundamentals', desc: 'Allocate 30 min/day to compounding strategies', icon: '📊', tone: 'from-orange-100 to-rose-100' },
            { title: 'Maintain English streak',        desc: 'Speaking practice 3x this week',                icon: '🎯', tone: 'from-violet-100 to-purple-100' },
            { title: 'Deep dive into React Hooks',     desc: 'Build 2 small projects to anchor learning',     icon: '⚛️', tone: 'from-emerald-100 to-teal-100' },
          ].map((r, i) => (
            <div key={i} className={`p-4 rounded-xl bg-gradient-to-br ${r.tone} border border-white/40`}>
              <div className="text-2xl mb-2">{r.icon}</div>
              <div className="font-semibold text-sm text-gray-800">{r.title}</div>
              <div className="text-xs text-gray-600 mt-1">{r.desc}</div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

// ─── Tab: Courses ─────────────────────────────────────────────────────
function CoursesTab({ showToast }: { showToast: (msg: string) => void }) {
  const [search, setSearch] = useState('');
  const filtered = COURSES_LIST.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search courses…"
            className="w-full pl-9 pr-3 py-2 bg-white border border-purple-100 rounded-xl text-sm focus:outline-none focus:border-purple-400" />
        </div>
        <select className="px-3 py-2 bg-white border border-purple-100 rounded-xl text-xs">
          <option>All Categories</option><option>Coding</option><option>Language</option>
        </select>
        <button onClick={() => showToast('New course added')}
          className="px-3 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white text-xs font-semibold flex items-center gap-1 hover:opacity-90">
          <Plus size={13} /> Add Course
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {filtered.map(c => (
          <div key={c.name} className="rounded-2xl overflow-hidden bg-white border border-purple-100 shadow-sm hover:shadow-md transition">
            <div className={`p-4 bg-gradient-to-br ${c.tone} text-white`}>
              <div className="text-3xl mb-2">{c.icon}</div>
              <div className="text-xs opacity-90">Course</div>
              <div className="font-bold text-base">{c.name}</div>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="text-center">
                  <div className="text-xs text-gray-500">Hours</div>
                  <div className="text-sm font-bold text-gray-800 stat-num">{c.hours}h</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500">Lessons</div>
                  <div className="text-sm font-bold text-gray-800 stat-num">{c.lessons}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500">Level</div>
                  <div className="text-sm font-bold text-purple-700">{c.level}</div>
                </div>
              </div>
              <button onClick={() => showToast(`Resume ${c.name}`)}
                className="w-full py-2 rounded-xl bg-purple-100 hover:bg-purple-200 text-purple-700 text-xs font-semibold transition">
                Resume Course
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="English Mastery" subtitle="In Progress" className="xl:col-span-2"
          action={<span className="text-xs text-emerald-600 font-medium px-2 py-1 bg-emerald-50 rounded-full">72% Complete</span>}
        >
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={PROGRESS_OVER_TIME}>
              <defs>
                <linearGradient id="engG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0e9ff" />
              <XAxis dataKey="d" stroke="#94a3b8" fontSize={10} />
              <YAxis stroke="#94a3b8" fontSize={10} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <Area type="monotone" dataKey="v" stroke="#7c5cbf" strokeWidth={2.5} fill="url(#engG)" />
            </AreaChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Study Streak" subtitle="Days in a row">
          <div className="text-center py-2">
            <div className="text-5xl">🔥</div>
            <div className="text-4xl font-bold text-orange-500 stat-num mt-1">12</div>
            <div className="text-xs text-gray-500">days</div>
            <div className="mt-3 grid grid-cols-7 gap-1">
              {Array(28).fill(null).map((_, i) => (
                <div key={i} className={`h-3 rounded ${i < 24 ? 'bg-orange-300' : 'bg-gray-100'}`} />
              ))}
            </div>
            <div className="text-[11px] text-gray-500 mt-2">28 day view</div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

// ─── Tab: Course Builder ──────────────────────────────────────────────
function CourseBuilderTab({ showToast }: { showToast: (msg: string) => void }) {
  const [courseName, setCourseName] = useState('Mastering Productive Habits');
  const [category, setCategory] = useState('Habits & Discipline');
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Course Information" subtitle="Design and organize your course" className="xl:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-700">Course Name</label>
              <input value={courseName} onChange={e => setCourseName(e.target.value)}
                className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-purple-400" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700">Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)}
                className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-purple-400">
                <option>Habits & Discipline</option><option>Coding</option><option>AI</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700">Target Audience</label>
              <input defaultValue="Self-improvement learners"
                className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-xl text-sm" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700">Estimated Hours</label>
              <input type="number" defaultValue="24"
                className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-xl text-sm" />
            </div>
          </div>
          <div className="mt-3">
            <label className="text-xs font-medium text-gray-700">Course Description</label>
            <textarea defaultValue="A comprehensive course on building lasting productive habits through behavioral science and progressive systems."
              rows={3}
              className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-xl text-sm" />
          </div>
          <div className="mt-3 flex gap-2 flex-wrap">
            <button onClick={() => showToast('Course saved!')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white text-xs font-semibold flex items-center gap-1.5 hover:opacity-90">
              <Save size={13} /> Save Draft
            </button>
            <button onClick={() => showToast('Preview opened')}
              className="px-4 py-2 rounded-xl border-2 border-purple-200 text-purple-700 text-xs font-semibold flex items-center gap-1.5 hover:bg-purple-50">
              <Eye size={13} /> Preview
            </button>
          </div>
        </SectionCard>

        <SectionCard title="Import Assets" subtitle="Bring in your existing content">
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Videos',   icon: Video,        count: 6,  tone: 'from-violet-400 to-purple-500' },
              { label: 'Articles', icon: FileText,     count: 24, tone: 'from-emerald-400 to-teal-500' },
              { label: 'Quizzes',  icon: FileQuestion, count: 18, tone: 'from-sky-400 to-blue-500' },
              { label: 'Modules',  icon: BookOpen,     count: 85, tone: 'from-orange-400 to-pink-500' },
            ].map((a, i) => {
              const Icon = a.icon;
              return (
                <div key={i} className={`p-3 rounded-xl bg-gradient-to-br ${a.tone} text-white text-center cursor-pointer hover:shadow-md transition`}
                  onClick={() => showToast(`Import ${a.label}`)}>
                  <Icon size={20} className="mx-auto mb-1" />
                  <div className="text-[10px] opacity-90">{a.label}</div>
                  <div className="text-xl font-bold stat-num">{a.count}</div>
                </div>
              );
            })}
          </div>
          <button onClick={() => showToast('File uploaded')}
            className="mt-3 w-full py-2 rounded-xl border-2 border-dashed border-purple-200 text-purple-600 text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-purple-50">
            <Upload size={13} /> Drop or Click to Upload
          </button>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Module Outline Builder" subtitle="Drag to reorder modules" className="xl:col-span-2"
          action={<button onClick={() => showToast('Module added')}
            className="text-xs px-2.5 py-1 rounded-lg bg-purple-100 text-purple-700 font-medium flex items-center gap-1">
            <Plus size={11} /> Add Module
          </button>}
        >
          <div className="space-y-2">
            {MODULES_OUTLINE.map((m, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-purple-50 to-violet-50 hover:shadow-sm transition">
                <div className="w-7 h-7 rounded-lg bg-purple-200 flex items-center justify-center text-xs font-bold text-purple-800">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-800">{m.name}</div>
                  <div className="text-[11px] text-gray-500">{m.time} · {m.items} lessons</div>
                </div>
                <button onClick={() => showToast('Editing module')}>
                  <Edit3 size={14} className="text-gray-400 hover:text-purple-600" />
                </button>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Course Structure Preview" subtitle="Final lesson layout">
          <div className="space-y-2">
            {[
              'Foundations of Habits',
              'Designing Your Environment',
              'Cue · Craving · Reward',
              'Goal & Habit Mapping',
              'Time Blocking Systems',
              'Habit Tracking & Review',
            ].map((title, i) => (
              <div key={i} className="flex items-center gap-2 p-2 rounded-lg hover:bg-purple-50/50 transition">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <div className="text-xs text-gray-700 flex-1">{title}</div>
                <CheckCircle2 size={12} className="text-emerald-500" />
              </div>
            ))}
          </div>
          <div className="mt-3 p-3 rounded-xl bg-gradient-to-br from-purple-100 to-violet-100 border border-purple-200">
            <div className="text-[11px] text-purple-700 font-medium uppercase tracking-wider mb-1">Lesson Preview</div>
            <div className="text-sm font-bold text-gray-800">The Habit Loop</div>
            <div className="text-xs text-gray-600 mt-1">Understand the 4 stages that drive lasting habits.</div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

// ─── Tab: Practice Lab ────────────────────────────────────────────────
function PracticeLabTab({ showToast }: { showToast: (msg: string) => void }) {
  const [code, setCode] = useState(`function Mountain() {
  return (
    <div className="mountain">
      <h1>Explore the Mountains</h1>
      <p>Beautiful scenery awaits.</p>
    </div>
  );
}`);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {PRACTICE_CARDS.map((p, i) => (
          <div key={i} className={`rounded-2xl p-4 bg-gradient-to-br ${p.tone} text-white shadow-sm hover:shadow-md transition cursor-pointer`}
            onClick={() => showToast(`Start ${p.name}`)}>
            <div className="text-2xl mb-2">{p.icon}</div>
            <div className="text-[11px] opacity-90">{p.name}</div>
            <div className="text-3xl font-bold stat-num mt-1">{p.score}%</div>
            <div className="mt-2 w-full bg-white/30 rounded-full h-1">
              <div className="bg-white h-1 rounded-full" style={{ width: `${p.score}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Task Prompt" subtitle="Build a reusable React Component">
          <div className="space-y-3">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-gray-500 font-medium mb-1">Requirements</div>
              <ul className="space-y-1 text-xs text-gray-700">
                <li className="flex gap-1.5"><CheckCircle2 size={12} className="text-emerald-500 mt-0.5" /> Component reusable across pages</li>
                <li className="flex gap-1.5"><CheckCircle2 size={12} className="text-emerald-500 mt-0.5" /> Props validation with TypeScript</li>
                <li className="flex gap-1.5"><CheckCircle2 size={12} className="text-emerald-500 mt-0.5" /> Responsive with Tailwind</li>
                <li className="flex gap-1.5"><Circle size={12} className="text-gray-300 mt-0.5" /> Add accessibility labels</li>
                <li className="flex gap-1.5"><Circle size={12} className="text-gray-300 mt-0.5" /> Write unit tests</li>
              </ul>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-gray-500 font-medium mb-1">Acceptance Criteria</div>
              <ul className="space-y-1 text-xs text-gray-700">
                <li>· Renders heading + image</li>
                <li>· Accepts custom className</li>
                <li>· Lazy loads image asset</li>
              </ul>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Code Workspace" subtitle="Try and submit your solution">
          <textarea
            value={code} onChange={e => setCode(e.target.value)}
            className="w-full bg-[#1e1b3a] rounded-xl p-3 font-mono text-xs text-purple-100 focus:outline-none"
            style={{ minHeight: 220 }}
          />
          <div className="mt-3 flex gap-2">
            <button onClick={() => showToast('Code executed!')}
              className="flex-1 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90">
              <Play size={12} /> Run Code
            </button>
            <button onClick={() => showToast('Solution submitted')}
              className="flex-1 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90">
              <Save size={12} /> Submit
            </button>
          </div>
        </SectionCard>

        <SectionCard title="Live Preview" subtitle="Output of your code">
          <div className="rounded-xl bg-gradient-to-br from-sky-100 to-blue-100 p-6 text-center" style={{ minHeight: 220 }}>
            <div className="text-4xl mb-2">⛰️</div>
            <div className="font-bold text-base text-gray-800">Explore the Mountains</div>
            <div className="text-xs text-gray-600 mt-1">Beautiful scenery awaits.</div>
            <button onClick={() => showToast('Learn More')}
              className="mt-3 px-3 py-1.5 rounded-lg bg-white text-sky-600 text-xs font-semibold hover:shadow-sm">
              Learn More
            </button>
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SectionCard title="Performance Overview" subtitle="Your improvement curve">
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={MASTERY_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0e9ff" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} />
              <YAxis stroke="#94a3b8" fontSize={10} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Recent Sessions" subtitle="Last 5 practice runs">
          <div className="space-y-2">
            {[
              { name: 'React Hooks Drill',   time: '2h ago', score: 92 },
              { name: 'TypeScript Generics', time: '1d ago', score: 78 },
              { name: 'Algorithm Sorting',   time: '2d ago', score: 85 },
              { name: 'CSS Grid Layout',     time: '3d ago', score: 88 },
              { name: 'API Integration',     time: '5d ago', score: 70 },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-purple-50 transition">
                <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                  <Code2 size={13} className="text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-gray-800">{s.name}</div>
                  <div className="text-[10px] text-gray-500">{s.time}</div>
                </div>
                <div className={`text-sm font-bold stat-num ${s.score >= 85 ? 'text-emerald-600' : 'text-amber-600'}`}>{s.score}%</div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

// ─── Tab: Resource Inbox ──────────────────────────────────────────────
function ResourceInboxTab({ showToast }: { showToast: (msg: string) => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {RESOURCES.map((r, i) => {
          const Icon = r.icon;
          return (
            <div key={i} className={`rounded-2xl p-4 bg-gradient-to-br ${r.tone} text-white shadow-sm hover:shadow-md transition cursor-pointer`}
              onClick={() => showToast(`View ${r.type}`)}>
              <Icon size={20} className="mb-2" />
              <div className="text-[11px] opacity-90">{r.type}</div>
              <div className="text-3xl font-bold stat-num">{r.count}</div>
              <div className="text-[10px] opacity-80 mt-1">Saved items</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Saved Resources" subtitle="Everything you've bookmarked" className="xl:col-span-2"
          action={
            <div className="flex gap-2">
              <select className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white">
                <option>All Categories</option>
              </select>
              <button onClick={() => showToast('Add resource')}
                className="px-3 py-1.5 rounded-lg bg-purple-100 text-purple-700 text-xs font-medium flex items-center gap-1">
                <Plus size={11} /> Add
              </button>
            </div>
          }
        >
          <div className="space-y-2">
            {SAVED_RESOURCES.map((r, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-purple-50 transition cursor-pointer">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-200 to-violet-200 flex items-center justify-center flex-shrink-0">
                  <Bookmark size={14} className="text-purple-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-800 truncate">{r.title}</div>
                  <div className="text-[11px] text-gray-500">{r.tag} · saved {r.date}</div>
                </div>
                <button onClick={() => showToast('Resource opened')}>
                  <ChevronRight size={14} className="text-gray-400" />
                </button>
              </div>
            ))}
          </div>
          <button onClick={() => showToast('Showing more')}
            className="mt-3 w-full py-2 rounded-xl border-2 border-purple-200 text-purple-700 text-xs font-semibold hover:bg-purple-50">
            Load More
          </button>
        </SectionCard>

        <div className="space-y-4">
          <SectionCard title="Most Saved Topics" subtitle="What you reference most">
            <div className="space-y-2.5">
              {[
                { name: 'Productivity',     pct: 84, tone: 'purple' as const },
                { name: 'Cognitive Biases', pct: 72, tone: 'emerald' as const },
                { name: 'Coding Patterns',  pct: 65, tone: 'sky' as const },
                { name: 'Mental Models',    pct: 58, tone: 'orange' as const },
              ].map(t => {
                const tone = TONE_BG[t.tone];
                return (
                  <div key={t.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-700">{t.name}</span>
                      <span className={`font-semibold stat-num ${tone.text}`}>{t.pct}%</span>
                    </div>
                    <div className={`w-full ${tone.bg} rounded-full h-1.5`}>
                      <div className={`${tone.bar} h-1.5 rounded-full`} style={{ width: `${t.pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>

          <SectionCard title="Pending Summaries" subtitle="To-do briefs">
            <div className="text-center py-3">
              <div className="relative inline-flex">
                <svg width="90" height="90" viewBox="0 0 90 90">
                  <circle cx="45" cy="45" r="38" stroke="#ede9ff" strokeWidth="8" fill="none" />
                  <circle cx="45" cy="45" r="38" stroke="#a78bfa" strokeWidth="8" fill="none"
                    strokeDasharray={2 * Math.PI * 38}
                    strokeDashoffset={2 * Math.PI * 38 * (1 - 0.7)}
                    strokeLinecap="round" transform="rotate(-90 45 45)" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-2xl font-bold stat-num text-purple-700">14</div>
                  <div className="text-[10px] text-gray-500">pending</div>
                </div>
              </div>
              <div className="mt-3 flex justify-center gap-2 text-[10px]">
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full">8 Done</span>
                <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded-full">3 Today</span>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

// ─── Tab: Schedule Planner ────────────────────────────────────────────
function SchedulePlannerTab({ showToast }: { showToast: (msg: string) => void }) {
  const days = ['Mon 18', 'Tue 19', 'Wed 20', 'Thu 21', 'Fri 22', 'Sat 23', 'Sun 24'];
  const blocks = [
    { day: 0, top: '12%', height: '15%', label: 'Work Shift',     tone: 'from-purple-300 to-purple-400'    },
    { day: 0, top: '50%', height: '12%', label: 'Light Study',    tone: 'from-emerald-200 to-emerald-300'  },
    { day: 1, top: '15%', height: '20%', label: 'React Lesson',   tone: 'from-sky-300 to-blue-400'         },
    { day: 1, top: '55%', height: '15%', label: 'AI Project',     tone: 'from-rose-300 to-pink-400'        },
    { day: 2, top: '10%', height: '10%', label: 'Morning Review', tone: 'from-amber-200 to-orange-300'     },
    { day: 2, top: '40%', height: '18%', label: 'English Speak',  tone: 'from-violet-300 to-purple-400'    },
    { day: 3, top: '20%', height: '14%', label: 'Practice Lab',   tone: 'from-emerald-300 to-teal-400'     },
    { day: 3, top: '60%', height: '12%', label: 'Reading',        tone: 'from-orange-200 to-pink-300'      },
    { day: 4, top: '25%', height: '20%', label: 'Investing 101',  tone: 'from-rose-300 to-fuchsia-400'     },
    { day: 5, top: '35%', height: '25%', label: 'Deep Work',      tone: 'from-purple-300 to-indigo-400'    },
    { day: 6, top: '45%', height: '10%', label: 'Review Notes',   tone: 'from-sky-200 to-cyan-300'         },
  ];
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded-lg bg-white border border-purple-100 text-xs">‹</button>
          <div className="text-base font-bold text-gray-900">May 2026</div>
          <button className="px-3 py-1.5 rounded-lg bg-white border border-purple-100 text-xs">›</button>
          <button onClick={() => showToast('Jump to today')}
            className="px-3 py-1.5 rounded-lg bg-purple-100 text-purple-700 text-xs font-medium">Today</button>
        </div>
        <div className="flex items-center gap-2">
          {['Day', 'Week', 'Month'].map((v, i) => (
            <button key={v} onClick={() => showToast(`${v} view`)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${i === 1 ? 'bg-purple-500 text-white' : 'bg-white border border-purple-100 text-gray-600'}`}>
              {v}
            </button>
          ))}
          <button className="px-3 py-1.5 rounded-lg bg-white border border-purple-100 text-xs flex items-center gap-1">
            <Filter size={11} /> Filter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        <SectionCard title="Weekly Schedule" subtitle="Drag blocks to adjust" className="xl:col-span-3">
          <div className="grid grid-cols-7 gap-1 mt-2">
            {days.map(d => (
              <div key={d} className="text-center text-[11px] font-semibold text-gray-600 pb-2 border-b border-gray-100">
                {d}
              </div>
            ))}
            {Array(7).fill(null).map((_, dayIdx) => (
              <div key={dayIdx} className="relative h-[420px] border-r border-gray-50">
                {Array(12).fill(null).map((_, hourIdx) => (
                  <div key={hourIdx} className="h-[35px] border-b border-gray-50 text-[9px] text-gray-300 pl-1">
                    {6 + hourIdx}:00
                  </div>
                ))}
                {blocks.filter(b => b.day === dayIdx).map((b, i) => (
                  <div key={i}
                    className={`absolute inset-x-1 rounded-lg bg-gradient-to-br ${b.tone} p-1.5 text-[10px] text-white font-medium shadow-sm cursor-pointer hover:shadow-md transition`}
                    style={{ top: b.top, height: b.height }}
                    onClick={() => showToast(`Edit ${b.label}`)}>
                    {b.label}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Schedule Logic" subtitle="Smart rules">
          <div className="space-y-3">
            {[
              { icon: Coffee,    text: 'Morning study blocks pre-shift' },
              { icon: Brain,     text: 'High-focus tasks during peak hours' },
              { icon: Zap,       text: 'Light tasks post-work to maintain streak' },
              { icon: Sparkles,  text: 'Auto break every 50 min' },
            ].map((r, i) => {
              const Icon = r.icon;
              return (
                <div key={i} className="flex items-start gap-2.5 text-xs">
                  <div className="w-7 h-7 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <Icon size={13} className="text-purple-700" />
                  </div>
                  <div className="text-gray-700 leading-snug">{r.text}</div>
                </div>
              );
            })}
          </div>
          <button onClick={() => showToast('Schedule auto-set')}
            className="mt-4 w-full py-2 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white text-xs font-semibold hover:opacity-90">
            Auto-Schedule Week
          </button>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {[
          { label: 'Planned Study Hours', value: '16.5h', sub: '+2h vs last week', tone: 'from-violet-400 to-purple-500' },
          { label: 'Completion Rate',     value: '92%',   sub: 'Excellent!',       tone: 'from-emerald-400 to-teal-500' },
          { label: 'Missed Sessions',     value: '2',     sub: 'Rescheduled',      tone: 'from-orange-400 to-pink-500' },
          { label: 'Auto Focus Score',    value: '88',    sub: '/100',             tone: 'from-sky-400 to-blue-500' },
        ].map((k, i) => (
          <div key={i} className="relative overflow-hidden rounded-2xl bg-white border border-purple-100 p-4 shadow-sm">
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${k.tone}`} />
            <div className="text-[11px] text-gray-500 uppercase tracking-wider">{k.label}</div>
            <div className="text-2xl font-bold text-gray-900 stat-num mt-1">{k.value}</div>
            <div className="text-[11px] text-gray-500 mt-1">{k.sub}</div>
          </div>
        ))}
      </div>

      <SectionCard title="Energy Forecast" subtitle="Plan around your peak performance windows">
        <ResponsiveContainer width="100%" height={140}>
          <AreaChart data={[
            { h: '6a', v: 30 }, { h: '8a', v: 72 }, { h: '10a', v: 88 },
            { h: '12p', v: 65 }, { h: '2p', v: 78 }, { h: '4p', v: 82 },
            { h: '6p', v: 55 }, { h: '8p', v: 35 }, { h: '10p', v: 18 },
          ]}>
            <defs>
              <linearGradient id="enG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0e9ff" />
            <XAxis dataKey="h" stroke="#94a3b8" fontSize={10} />
            <YAxis stroke="#94a3b8" fontSize={10} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            <Area type="monotone" dataKey="v" stroke="#f59e0b" strokeWidth={2.5} fill="url(#enG)" />
          </AreaChart>
        </ResponsiveContainer>
      </SectionCard>
    </div>
  );
}

// ─── Tab: Exams & Certificates ────────────────────────────────────────
function ExamsCertificatesTab({ showToast }: { showToast: (msg: string) => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Exam Readiness',      value: '87%', sub: 'Average across all', tone: 'from-violet-400 to-purple-500', icon: Trophy },
          { label: 'Pass Rate',           value: '92%', sub: '11 of 12 passed',    tone: 'from-emerald-400 to-teal-500',  icon: CheckCircle2 },
          { label: 'Upcoming Exams',      value: '3',   sub: 'Next: 22 May',       tone: 'from-orange-400 to-rose-500',   icon: Calendar },
          { label: 'Certificates Earned', value: '12',  sub: '4 this quarter',     tone: 'from-sky-400 to-blue-500',      icon: Award },
        ].map((k, i) => {
          const Icon = k.icon;
          return (
            <div key={i} className="relative overflow-hidden rounded-2xl bg-white border border-purple-100 p-4 shadow-sm">
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${k.tone}`} />
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[11px] text-gray-500 uppercase tracking-wider">{k.label}</div>
                  <div className="text-3xl font-bold text-gray-900 stat-num mt-1">{k.value}</div>
                  <div className="text-[11px] text-gray-500 mt-1">{k.sub}</div>
                </div>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${k.tone} flex items-center justify-center`}>
                  <Icon size={18} className="text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Assessment List" subtitle="Track your upcoming and past exams" className="xl:col-span-2"
          action={
            <div className="flex gap-2">
              <select className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white">
                <option>All Status</option>
              </select>
              <button onClick={() => showToast('Add new exam')}
                className="px-3 py-1.5 rounded-lg bg-purple-100 text-purple-700 text-xs font-medium flex items-center gap-1">
                <Plus size={11} /> Add
              </button>
            </div>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="text-[10px] uppercase tracking-wider text-gray-500 border-b border-gray-100">
                <tr>
                  <th className="text-left py-2">Exam</th>
                  <th className="text-left py-2">Date</th>
                  <th className="text-left py-2">Level</th>
                  <th className="text-left py-2">Status</th>
                  <th className="text-right py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {EXAMS.map((e, i) => (
                  <tr key={i} className="border-b border-gray-50 hover:bg-purple-50/30 transition">
                    <td className="py-3 font-semibold text-gray-800">{e.name}</td>
                    <td className="py-3 text-gray-600">{e.date}</td>
                    <td className="py-3"><span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 text-[10px]">{e.level}</span></td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                        e.status === 'Upcoming' ? 'bg-orange-100 text-orange-700' :
                        e.status === 'Studying' ? 'bg-sky-100 text-sky-700' :
                        'bg-gray-100 text-gray-600'
                      }`}>{e.status}</span>
                    </td>
                    <td className="py-3 text-right">
                      <button onClick={() => showToast(`Open ${e.name}`)}
                        className="text-purple-600 hover:underline">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <SectionCard title="Certificates Earned" subtitle="Your achievements">
          <div className="space-y-3">
            {CERTIFICATES.map(c => {
              const tone = TONE_BG[c.color as ToneKey];
              return (
                <div key={c.name} className={`p-3 rounded-xl ${tone.bg} border border-white relative overflow-hidden`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${tone.bar} flex items-center justify-center flex-shrink-0`}>
                      <Award size={16} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-gray-800 truncate">{c.name}</div>
                      <div className="text-[11px] text-gray-500">{c.issuer}</div>
                      <div className={`text-[10px] ${tone.text} font-medium mt-0.5`}>Earned {c.date}</div>
                    </div>
                    <button onClick={() => showToast(`Download ${c.name}`)}>
                      <Download size={14} className={tone.text} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="How to Unlock Certificate" subtitle="Steps to earn your next credential">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { step: '01', title: 'Complete Course Modules', desc: 'Finish all required lessons and quizzes',            tone: 'from-violet-100 to-purple-100' },
            { step: '02', title: 'Pass Final Assessment',   desc: 'Score 80% or higher on the cumulative test',         tone: 'from-emerald-100 to-teal-100' },
            { step: '03', title: 'Project Submission',     desc: 'Submit a capstone project demonstrating mastery',     tone: 'from-orange-100 to-pink-100' },
          ].map((s, i) => (
            <div key={i} className={`p-4 rounded-xl bg-gradient-to-br ${s.tone} border border-white/50`}>
              <div className="text-3xl font-bold text-purple-700 stat-num opacity-50">{s.step}</div>
              <div className="font-bold text-sm text-gray-800 mt-1">{s.title}</div>
              <div className="text-xs text-gray-600 mt-1">{s.desc}</div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

// ─── Tab: Review & Portfolio ──────────────────────────────────────────
function ReviewPortfolioTab({ showToast }: { showToast: (msg: string) => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Projects Built',   value: '14',  sub: 'In portfolio',  tone: 'from-violet-400 to-purple-500' },
          { label: 'Public Repos',     value: '23',  sub: 'On GitHub',     tone: 'from-emerald-400 to-teal-500' },
          { label: 'Lessons Reviewed', value: '142', sub: '+18 this week', tone: 'from-sky-400 to-blue-500' },
          { label: 'Portfolio Score',  value: '91',  sub: 'Excellent',     tone: 'from-rose-400 to-fuchsia-500' },
        ].map((k, i) => (
          <div key={i} className="relative overflow-hidden rounded-2xl bg-white border border-purple-100 p-4 shadow-sm">
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${k.tone}`} />
            <div className="text-[11px] text-gray-500 uppercase tracking-wider">{k.label}</div>
            <div className="text-3xl font-bold text-gray-900 stat-num mt-1">{k.value}</div>
            <div className="text-[11px] text-gray-500 mt-1">{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <SectionCard title="Portfolio Projects" subtitle="Showcase of your work" className="xl:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { name: 'Weather App',    tag: 'React',   tone: 'from-violet-400 to-purple-500' },
              { name: 'AI Chatbot',     tag: 'Python',  tone: 'from-emerald-400 to-teal-500' },
              { name: 'Portfolio Site', tag: 'Next.js', tone: 'from-sky-400 to-blue-500' },
              { name: 'Habit Tracker',  tag: 'Mobile',  tone: 'from-orange-400 to-rose-500' },
            ].map((p, i) => (
              <div key={i} className="rounded-xl overflow-hidden border border-purple-100 hover:shadow-md transition">
                <div className={`h-24 bg-gradient-to-br ${p.tone} flex items-center justify-center`}>
                  <Code2 size={32} className="text-white/80" />
                </div>
                <div className="p-3">
                  <div className="font-bold text-sm text-gray-800">{p.name}</div>
                  <div className="text-[10px] text-gray-500 mt-1">{p.tag}</div>
                  <button onClick={() => showToast(`View ${p.name}`)}
                    className="mt-2 text-xs text-purple-600 font-medium hover:underline">View →</button>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Reflection Log" subtitle="Weekly review">
          <div className="space-y-3">
            {[
              { week: 'Week 21', win: 'Finished React Module', loss: 'Missed 2 sessions' },
              { week: 'Week 20', win: 'AI capstone progress',  loss: 'Skipped review' },
              { week: 'Week 19', win: 'Streak hit 14 days',    loss: 'Weak focus mid-week' },
            ].map((r, i) => (
              <div key={i} className="p-3 rounded-xl bg-purple-50/40">
                <div className="text-[11px] font-semibold text-purple-700">{r.week}</div>
                <div className="text-xs text-emerald-700 mt-1">✓ {r.win}</div>
                <div className="text-xs text-rose-600 mt-0.5">✗ {r.loss}</div>
              </div>
            ))}
          </div>
          <button onClick={() => showToast('Add new entry')}
            className="mt-3 w-full py-2 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white text-xs font-semibold">
            Add Reflection
          </button>
        </SectionCard>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────
export default function LearningPage() {
  const [activeTab, setActiveTab] = useState<LearningTab>('Overall');
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  return (
    <>
      <TopBar title="Learning" subtitle="Build skills. Track progress. Master your craft." />

      {/* Tabs */}
      <div className="mb-4 overflow-x-auto rounded-2xl border border-purple-100/70 bg-white/80 p-2 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="flex min-w-max items-center gap-2">
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`h-10 rounded-xl px-4 text-[12px] font-extrabold whitespace-nowrap transition ${
                activeTab === tab
                  ? 'bg-purple-100 text-purple-700 shadow-[inset_0_-2px_0_rgba(124,58,237,0.45)] dark:bg-purple-500/20 dark:text-purple-300'
                  : 'text-slate-500 hover:bg-purple-50 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-purple-500/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div>
        {activeTab === 'Overall'              && <OverallTab            showToast={showToast} />}
        {activeTab === 'Skill Roadmap'        && <SkillRoadmapTab       showToast={showToast} />}
        {activeTab === 'Courses'              && <CoursesTab            showToast={showToast} />}
        {activeTab === 'Course Builder'       && <CourseBuilderTab      showToast={showToast} />}
        {activeTab === 'Practice Lab'         && <PracticeLabTab        showToast={showToast} />}
        {activeTab === 'Resource Inbox'       && <ResourceInboxTab      showToast={showToast} />}
        {activeTab === 'Schedule Planner'     && <SchedulePlannerTab    showToast={showToast} />}
        {activeTab === 'Exams & Certificates' && <ExamsCertificatesTab  showToast={showToast} />}
        {activeTab === 'Review & Portfolio'   && <ReviewPortfolioTab    showToast={showToast} />}
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-gradient-to-r from-purple-500 to-violet-500 text-white px-5 py-3 rounded-2xl shadow-xl text-sm font-medium z-50 flex items-center gap-2">
          <CheckCircle2 size={15} /> {toast}
        </div>
      )}
    </>
  );
}
