'use client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { strategyPerformance } from '@/lib/mockData';

const playbook = [
  { name:'ICT Silver Bullet', winRate:72, r:14.22, live:68, status:'Active', tags:['Kill Zones','Liquidity','FVG'] },
  { name:'London Kill Zone', winRate:68, r:13.26, live:65, status:'Active', tags:['London','H1','Breakout'] },
  { name:'Breakout + Retest', winRate:65, r:6.13, live:62, status:'Testing', tags:['Breakout','H4','Retest'] },
  { name:'Trend Following', winRate:58, r:3.20, live:55, status:'Testing', tags:['Trend','D1','SMA'] },
  { name:'Mean Reversion', winRate:42, r:-12.48, live:38, status:'Review', tags:['Mean','M15','Scalp'] },
];

const statusColors: Record<string, string> = { Active:'#10b981', Testing:'#f97316', Review:'#f43f5e' };

export default function StrategyTab() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Playbook */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-semibold text-sm text-gray-800 mb-4">Strategy Playbook</div>
          <div className="space-y-3">
            {playbook.map(s=>(
              <div key={s.name} className="p-4 rounded-xl border border-gray-100 hover:border-purple-200 transition">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-semibold text-sm text-gray-800">{s.name}</div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                      style={{background:statusColors[s.status]+'20',color:statusColors[s.status]}}>
                      {s.status}
                    </span>
                  </div>
                </div>
                <div className="flex gap-4 text-xs text-gray-500 mb-2">
                  <span>Win Rate: <span className="font-semibold text-gray-700">{s.winRate}%</span></span>
                  <span>Backtest R: <span className={`font-semibold ${s.r>0?'text-emerald-500':'text-red-400'}`}>{s.r>0?'+':''}{s.r}R</span></span>
                  <span>Live: <span className="font-semibold text-gray-700">{s.live}%</span></span>
                </div>
                <div className="flex gap-1 flex-wrap">
                  {s.tags.map(t=>(
                    <span key={t} className="text-[10px] bg-purple-50 text-purple-600 px-2 py-0.5 rounded-lg">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strategy Chart */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
            <div className="font-semibold text-sm text-gray-800 mb-3">Performance Comparison</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={strategyPerformance} layout="vertical" barCategoryGap="30%">
                <XAxis type="number" tick={{fontSize:8,fill:'#9ca3af'}} axisLine={false} tickLine={false}
                  tickFormatter={v=>`$${(v/1000).toFixed(0)}K`}/>
                <YAxis type="category" dataKey="name" tick={{fontSize:9,fill:'#6b7280'}} axisLine={false} tickLine={false} width={90}/>
                <Tooltip formatter={(v:number)=>[`$${v.toLocaleString()}`,'P&L']}/>
                <Bar dataKey="pnl" radius={[0,6,6,0]}>
                  {strategyPerformance.map((_,i)=><Cell key={i} fill={['#7c5cbf','#a78bfa','#c4b5fd','#ddd6fe'][i]}/>)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-purple-50 rounded-2xl p-4 border border-purple-100">
            <div className="font-semibold text-sm text-purple-700 mb-2">Setup Entry Rules</div>
            <div className="space-y-1.5 text-xs text-gray-600">
              <div className="flex gap-2"><span className="text-emerald-500">✓</span> London Kill Zone &amp; Asia High/Low โดยสสี่ London Session</div>
              <div className="flex gap-2"><span className="text-emerald-500">✓</span> Breakout / Retest ทำกำไรได้ (R: 5:1) &gt; 25 ครั้ง</div>
              <div className="flex gap-2"><span className="text-emerald-500">✓</span> การรวบรวม Risk 1% ต่อครั้ง ช่วยลด Drawdown มาก</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
