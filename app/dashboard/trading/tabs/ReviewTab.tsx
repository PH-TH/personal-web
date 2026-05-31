'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, ReferenceLine, Cell,
} from 'recharts';
import {
  weeklyPerfData, equityTrendMonthly, psychologyTrend,
  bestAssets, negativeHabits, sessionReviewMatrix,
} from '@/lib/mockData';
import KpiCard from '@/components/KpiCard';
import { Camera, DollarSign, Target, Award, Brain, BarChart2 } from 'lucide-react';

const kpis = [
  { title: 'Weekly P&L', value: '+$4,562.31', change: '+2.41%', positive: true, icon: <Camera size={14} color="#7c5cbf"/>, iconBg:'#ede9ff', color:'#7c5cbf' },
  { title: 'Monthly P&L (MTD)', value: '+$12,874.23', change: '+7.36%', positive: true, icon: <DollarSign size={14} color="#10b981"/>, iconBg:'#d1fae5', color:'#10b981' },
  { title: 'Win Rate', value: '61.54%', change: '+5.21%', positive: true, icon: <Target size={14} color="#f59e0b"/>, iconBg:'#fef3c7', color:'#f59e0b' },
  { title: 'Profit Factor Ratio', value: '88.24%', change: '+6.82%', positive: true, icon: <Award size={14} color="#38bdf8"/>, iconBg:'#e0f2fe', color:'#38bdf8' },
  { title: 'Psychology Score', value: '78 / 100', change: '+7 pts', positive: true, icon: <Brain size={14} color="#a78bfa"/>, iconBg:'#ede9ff', color:'#a78bfa' },
  { title: 'Improvement Score', value: '82 / 100', change: '+8 pts', positive: true, icon: <BarChart2 size={14} color="#10b981"/>, iconBg:'#d1fae5', color:'#10b981' },
];

function getWRColor(v: number): string {
  if (v >= 65) return '#10b981';
  if (v >= 55) return '#6ee7b7';
  if (v >= 45) return '#fbbf24';
  return '#f87171';
}

const ruleCompliance = [
  { rule:'Set Stop Loss', desc:'วางจุดตัดขาดทุนทุกดีล', pct:95.2, ok:true },
  { rule:'Wait for Confirmation', desc:'รอสัญญาณครบก่อนเข้า', pct:88.2, ok:true },
  { rule:'Risk Limit', desc:'คุมความเสี่ยงไม่เกินแผน', pct:92.1, ok:true },
  { rule:'Complete Journal', desc:'บันทึกหลังจบดีลครบถ้วน', pct:90.1, ok:true },
  { rule:'Avoid Overtrading', desc:'ลดจำนวนดีลที่ไม่จำเป็น', pct:80.5, ok:false },
  { rule:'Avoid FOMO', desc:'ไม่ไล่ราคาเมื่อพลาดจังหวะ', pct:76.2, ok:false },
];

export default function ReviewTab() {
  const router = useRouter();
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  };

  const saveWeeklyReview = () => {
    localStorage.setItem('alpha-trader-weekly-review', JSON.stringify({
      range: 'Jan-May 2026',
      savedAt: new Date().toISOString(),
      focus: 'London + New York',
    }));
    showToast('Weekly review saved');
  };

  const openBacktestPlan = () => {
    localStorage.setItem('alpha-trader-review-backtest-plan', 'Low Volatility / London + New York / Jan-May 2026');
    router.replace('/dashboard/trading?tab=backtest');
  };

  return (
    <div className="space-y-4">
      {toast && (
        <div className="fixed right-5 top-5 z-50 rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-[12px] font-bold text-emerald-700 shadow-[0_18px_44px_rgba(45,35,95,0.16)]">
          {toast}
        </div>
      )}
      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {kpis.map(k=><KpiCard key={k.title} {...k}/>)}
      </div>

      {/* Row 2: Weekly Chart + Equity Trend + Biggest Win/Loss */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Weekly Performance */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-extrabold text-[15px] text-[#151a3d] mb-1">Weekly Performance</div>
          <div className="mb-2 text-[11px] font-medium text-slate-500">สรุปกำไรขาดทุนรายวันในช่วงล่าสุด</div>
          <div className="flex gap-3 text-[10px] text-gray-400 mb-2">
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-purple-500 inline-block"/>Equity P&L</span>
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 border-t border-dashed border-gray-400 inline-block"/>Drawdown guide</span>
          </div>
          <div className="text-right font-bold text-purple-700 text-sm mb-2">+$4,562.31</div>
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={weeklyPerfData} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ebff"/>
              <XAxis dataKey="day" tick={{fontSize:8,fill:'#9ca3af'}} axisLine={false} tickLine={false}/>
              <YAxis tickFormatter={v=>`$${(v/1000).toFixed(0)}K`} tick={{fontSize:8,fill:'#9ca3af'}} axisLine={false} tickLine={false} width={35}/>
              <Tooltip formatter={(v:number)=>[`$${v.toLocaleString()}`]}/>
              <ReferenceLine y={0} stroke="#e5e7eb"/>
              <Bar dataKey="equity" radius={[999,999,0,0]} barSize={8}>
                {weeklyPerfData.map((d,i)=>(
                  <Cell key={i} fill={d.equity>=0?'#7c5cbf':'#f43f5e'}/>
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Equity Trend MTD */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-extrabold text-[15px] text-[#151a3d] mb-1">Equity Trend</div>
          <div className="mb-2 text-[11px] font-medium text-slate-500">ทิศทาง equity ตั้งแต่ Jan-May 2026</div>
          <div className="flex gap-3 text-[10px] text-gray-400 mb-2">
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-purple-500 inline-block"/>Equity</span>
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 border-t border-dashed border-gray-400 inline-block"/>MA(7)</span>
          </div>
          <ResponsiveContainer width="100%" height={175}>
            <AreaChart data={equityTrendMonthly}>
              <defs>
                <linearGradient id="rvEq" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c5cbf" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#7c5cbf" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ebff"/>
              <XAxis dataKey="date" tick={{fontSize:8,fill:'#9ca3af'}} axisLine={false} tickLine={false}/>
              <YAxis tickFormatter={v=>`${(v/1000).toFixed(0)}K`} tick={{fontSize:8,fill:'#9ca3af'}} axisLine={false} tickLine={false} width={35}/>
              <Tooltip formatter={(v:number)=>[`$${v.toLocaleString()}`]}/>
              <Area type="monotone" dataKey="equity" stroke="#7c5cbf" strokeWidth={1.8} fill="url(#rvEq)" dot={{fill:'#7c5cbf',r:2.2}} activeDot={{ r: 3.5 }}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Biggest Win vs Loss */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-semibold text-sm text-gray-800 mb-3">Biggest Win vs Biggest Loss (MTD)</div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
              <div className="text-[10px] text-gray-400 mb-1">Biggest Win</div>
              <div className="font-bold text-xs text-gray-800">XAUUSD</div>
              <div className="font-bold text-emerald-500 text-sm">+$3,482.21</div>
              <div className="text-[10px] text-gray-400">+3.21%</div>
              <div className="text-[9px] text-gray-400 mt-1">30 May 2026 · New York</div>
              <div className="h-12 mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={[{v:1},{v:2},{v:1.5},{v:3.2},{v:3.5}]}>
                    <Line type="monotone" dataKey="v" stroke="#10b981" strokeWidth={1.5} dot={false}/>
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-red-50 rounded-xl p-3 border border-red-100">
              <div className="text-[10px] text-gray-400 mb-1">Biggest Loss</div>
              <div className="font-bold text-xs text-gray-800">BTCUSD</div>
              <div className="font-bold text-red-400 text-sm">-$1,102.33</div>
              <div className="text-[10px] text-gray-400">-2.11%</div>
              <div className="text-[9px] text-gray-400 mt-1">28 May 2026 · London</div>
              <div className="h-12 mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={[{v:2},{v:1.5},{v:1},{v:-0.5},{v:-1}]}>
                    <Line type="monotone" dataKey="v" stroke="#f43f5e" strokeWidth={1.5} dot={false}/>
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Best Assets + Negative Habits + Session Review + Psychology */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Best Assets */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-extrabold text-[15px] text-[#151a3d] mb-1">Top Profitable Assets</div>
          <div className="mb-3 text-[11px] font-medium text-slate-500">สินทรัพย์ที่ทำเงินดีที่สุดในปีนี้</div>
          <div className="space-y-2">
            {bestAssets.map(a=>(
              <div key={a.asset}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-gray-700">{a.asset}</span>
                  <span className="text-emerald-500 font-semibold">+${a.pnl.toLocaleString()} <span className="text-gray-400">({a.pct}%)</span></span>
                </div>
                <div className="bg-gray-100 rounded-full h-1.5">
                  <div className="bg-emerald-400 h-1.5 rounded-full" style={{width:`${a.pct}%`}}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Negative Habits */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-extrabold text-[15px] text-[#151a3d] mb-1">Top Negative Habits</div>
          <div className="mb-3 text-[11px] font-medium text-slate-500">พฤติกรรมที่ควรลดในรอบถัดไป</div>
          <div className="space-y-2">
            {negativeHabits.map(h=>(
              <div key={h.habit}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600">{h.habit}</span>
                  <span className="font-semibold text-gray-800">{h.count}x</span>
                </div>
                <div className="bg-gray-100 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full" style={{width:`${h.count/25*100}%`,background:h.color}}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Session Review */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-extrabold text-[15px] text-[#151a3d] mb-1">Session Review</div>
          <div className="mb-3 text-[11px] font-medium text-slate-500">เปรียบเทียบ win rate ตาม session</div>
          <table className="w-full text-[10px]">
            <thead>
              <tr>
                <th className="text-left text-gray-400 pb-2 font-normal"></th>
                {['Asia','London','New York'].map(s=>(
                  <th key={s} className="text-center text-gray-400 pb-2 font-normal">{s}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sessionReviewMatrix.map(row=>(
                <tr key={row.day}>
                  <td className="text-gray-500 py-1 font-medium pr-2">{row.day}</td>
                  {[row.asia,row.london,row.ny].map((v,i)=>(
                    <td key={i} className="py-0.5 px-1">
                      <div className="h-7 rounded-lg flex items-center justify-center text-[9px] font-semibold"
                        style={{background:getWRColor(v)+'40',color:getWRColor(v)}}>
                        {v}%
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="text-gray-400 font-medium pt-2 text-[9px]">Avg</td>
                {[56,62,70].map((v,i)=>(
                  <td key={i} className="pt-1 px-1">
                    <div className="h-7 rounded-lg flex items-center justify-center text-[9px] font-bold bg-purple-100 text-purple-700">{v}%</div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Psychology Trend */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-extrabold text-[15px] text-[#151a3d] mb-1">Psychology Trend</div>
          <div className="mb-2 text-[11px] font-medium text-slate-500">คะแนนวินัยและอารมณ์รายวัน</div>
          <div className="flex gap-3 text-[10px] text-gray-400 mb-2">
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-purple-500 inline-block"/>Score</span>
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 border-t border-dashed border-gray-400 inline-block"/>Mood Avg</span>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={psychologyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f5f3ff"/>
              <XAxis dataKey="date" tick={{fontSize:7,fill:'#9ca3af'}} axisLine={false} tickLine={false}/>
              <YAxis domain={[50,100]} tick={{fontSize:7,fill:'#9ca3af'}} axisLine={false} tickLine={false} width={25}/>
              <Tooltip/>
              <Line type="monotone" dataKey="score" stroke="#7c5cbf" strokeWidth={1.8} dot={{fill:'#7c5cbf',r:2}} activeDot={{ r: 3.5 }}/>
              <Line type="monotone" dataKey="mood" stroke="#a78bfa" strokeWidth={1.2} strokeDasharray="4 2" dot={false}/>
            </LineChart>
          </ResponsiveContainer>
          <div className="text-right text-lg font-bold text-purple-700 mt-1">78 😊</div>
        </div>
      </div>

      {/* Row 4: Rule Compliance + Edge/Mistake Cards + Recommendation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Rule Compliance */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-extrabold text-[15px] text-[#151a3d] mb-1">Rule Compliance</div>
          <div className="mb-3 text-[11px] font-medium text-slate-500">กฎหลักที่ต้องรักษาให้สม่ำเสมอ</div>
          <div className="space-y-2.5">
            {ruleCompliance.map(r=>(
              <div key={r.rule} className="grid grid-cols-[18px_1fr_auto] items-center gap-2">
                <span className={`text-sm flex-shrink-0 ${r.ok?'text-emerald-500':'text-red-400'}`}>{r.ok?'✓':'✗'}</span>
                <span className="text-[10px] text-gray-600">
                  <span className="font-extrabold text-slate-700">{r.rule}</span>
                  <span className="ml-1 text-slate-400">{r.desc}</span>
                </span>
                <span className={`text-xs font-bold ${r.ok?'text-emerald-500':'text-red-400'}`}>{r.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Edge / Mistake / Strategy / Backtest Cards */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="grid grid-cols-2 gap-3">
            {[
              { label:'Best Edge This Week', sub:'Breakout + Retest', detail:'Win Rate 68%  ·  ได้กำไร +2.64  ·  ทำกำไร $2,482.31', color:'#10b981', bg:'#d1fae5' },
              { label:'Main Mistake This Week', sub:'ถือขาดทุนนานเกินมาก', detail:'เกิดขึ้น 24 ครั้ง  ·  ขาดทุน -$1,102.33', color:'#f97316', bg:'#fff7ed' },
              { label:'Asset to Avoid', sub:'BTCUSD', detail:'Win Rate 38%  ·  RR เฉลี่ย 2.21', color:'#f43f5e', bg:'#fff1f2' },
              { label:'Strategy to Focus', sub:'Price Following', detail:'Win Rate 61%', color:'#7c5cbf', bg:'#ede9ff' },
            ].map(c=>(
              <div key={c.label} className="rounded-xl p-3 border" style={{background:c.bg+'80',borderColor:c.color+'40'}}>
                <div className="text-[9px] font-semibold mb-1" style={{color:c.color}}>{c.label}</div>
                <div className="text-xs font-bold text-gray-800">{c.sub}</div>
                <div className="text-[9px] text-gray-500 mt-1">{c.detail}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendation */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-extrabold text-[15px] text-[#151a3d] mb-1">Review Recommendation</div>
          <div className="mb-3 text-[11px] font-medium text-slate-500">คำแนะนำสั้น ๆ สำหรับรอบถัดไป</div>
          <div className="space-y-3 mb-4">
            {[
              'รักษาวินัยก่อนเข้าออเดอร์ และรอ confirmation ให้ครบ',
              'ลดการเข้าไม้ก่อนข่าว เพราะเป็นจุดที่ทำให้ drawdown สูง',
              'โฟกัส London และ New York เพราะสถิติชัดที่สุด',
            ].map((r,i)=>(
              <div key={i} className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{background:'linear-gradient(135deg,#7c5cbf,#a78bfa)'}}>
                  {i+1}
                </div>
                <div className="text-xs text-gray-600">{r}</div>
              </div>
            ))}
          </div>
          <div className="bg-purple-50 rounded-xl p-3 border border-purple-100">
            <div className="text-[10px] text-purple-600 font-semibold mb-1">Coach Insight</div>
            <div className="text-[10px] text-gray-600 italic">
              วินัยชนะอารมณ์ได้เสมอ ถ้าทำตามแผนซ้ำ ๆ ผลลัพธ์จะค่อย ๆ ดีขึ้น
            </div>
            <div className="text-[10px] text-purple-500 mt-1 font-medium">– Coach Alpha</div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={saveWeeklyReview} className="rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-4 py-2 text-[11px] font-extrabold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5">
              Save Weekly Review
            </button>
            <button onClick={openBacktestPlan} className="rounded-xl border border-purple-100 bg-white px-4 py-2 text-[11px] font-extrabold text-purple-700 transition hover:bg-purple-50">
              Open Backtest Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
