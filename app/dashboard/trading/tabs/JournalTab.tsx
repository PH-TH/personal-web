'use client';
import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, ReferenceLine,
} from 'recharts';
import { recentTrades, setupDistribution, rMultipleData } from '@/lib/mockData';
import KpiCard from '@/components/KpiCard';
import { TrendingUp, Target, BarChart2, Award, ChevronDown, MoreVertical } from 'lucide-react';

const kpis = [
  { title: 'Total Trades', value: '126', change: '+18.9% จากเดือนก่อน', positive: true, icon: <BarChart2 size={14} color="#7c5cbf"/>, iconBg:'#ede9ff', color:'#7c5cbf' },
  { title: 'Win Rate (%)', value: '68.3%', change: '+9.2%', positive: true, icon: <Target size={14} color="#10b981"/>, iconBg:'#d1fae5', color:'#10b981' },
  { title: 'Followed Plan %', value: '72.1%', change: '+7.6%', positive: true, icon: <Award size={14} color="#38bdf8"/>, iconBg:'#e0f2fe', color:'#38bdf8' },
  { title: 'Average R', value: '+0.82R', change: '+0.38R', positive: true, icon: <TrendingUp size={14} color="#f59e0b"/>, iconBg:'#fef3c7', color:'#f59e0b' },
  { title: 'Average Win', value: '+1.68R', change: '+0.42R', positive: true, icon: <TrendingUp size={14} color="#10b981"/>, iconBg:'#d1fae5', color:'#10b981' },
  { title: 'Average MAE', value: '-0.72R', change: '-0.18R', positive: false, icon: <TrendingUp size={14} color="#f43f5e"/>, iconBg:'#fff1f2', color:'#f43f5e' },
];

const setupColors = ['#7c5cbf','#10b981','#38bdf8','#f97316','#f43f5e'];

export default function JournalTab() {
  const [newTrade, setNewTrade] = useState({ symbol:'XAUUSD', side:'Long', session:'', strategy:'', result:'Win', emotion:'', mfe:'', mae:'', r:'', notes:'' });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert('บันทึกการเทรดสำเร็จ! (Mock)');
  }

  return (
    <div className="space-y-4">
      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {kpis.map(k=><KpiCard key={k.title} {...k}/>)}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Left: R-Multiple chart + Trades */}
        <div className="xl:col-span-2 space-y-4">
          {/* R-Multiple Bar Chart */}
          <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <div className="font-semibold text-sm text-gray-800">การกระจายผลการเทรด (R-Multiple)</div>
              <div className="flex gap-2">
                <select className="text-xs border border-purple-100 rounded-lg px-2 py-1 text-gray-600 focus:outline-none">
                  <option>R ทั้งหมด</option>
                </select>
                <select className="text-xs border border-purple-100 rounded-lg px-2 py-1 text-gray-600 focus:outline-none">
                  <option>R-Multiple</option>
                </select>
              </div>
            </div>
            <div className="flex gap-4">
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={rMultipleData} barCategoryGap="10%">
                  <XAxis hide/>
                  <YAxis tick={{fontSize:8,fill:'#9ca3af'}} axisLine={false} tickLine={false} domain={[-3.5,3.5]} width={28}/>
                  <Tooltip formatter={(v:number)=>[`${v}R`,'Result']}/>
                  <ReferenceLine y={0} stroke="#e5e7eb" strokeWidth={1}/>
                  <Bar dataKey="r" radius={[3,3,0,0]}>
                    {rMultipleData.map((d,i)=>(
                      <Cell key={i} fill={d.win?'#10b981':'#f43f5e'}/>
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="flex-shrink-0 space-y-2 text-xs">
                <div className="text-emerald-500 font-bold text-sm">+103.52R</div>
                <div className="text-gray-400 text-[10px]">Total Profit</div>
                <div className="text-red-400 font-bold text-sm">-90.21R</div>
                <div className="text-gray-400 text-[10px]">Total Loss</div>
                <div className="text-purple-600 font-bold text-sm">+13.31R</div>
                <div className="text-gray-400 text-[10px]">Net</div>
              </div>
            </div>
          </div>

          {/* Recent Trades */}
          <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <div className="font-semibold text-sm text-gray-800">การเทรดล่าสุด</div>
              <button className="text-xs text-purple-600 hover:underline">ดูทั้งหมด →</button>
            </div>
            <div className="space-y-2">
              {recentTrades.map(t=>(
                <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-purple-50 transition border border-transparent hover:border-purple-100">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold"
                    style={{background:t.asset==='XAUUSD'?'#fef3c7':t.asset==='NAS100'?'#d1fae5':t.asset==='EURUSD'?'#e0f2fe':'#fff1f2'}}>
                    {t.asset.slice(0,2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xs text-gray-800">{t.asset}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${t.side==='LONG'?'bg-emerald-100 text-emerald-700':'bg-red-100 text-red-500'}`}>{t.side}</span>
                    </div>
                    <div className="text-[10px] text-gray-400">{t.entry} → {t.exit} · {t.setup} · {t.session}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className={`font-bold text-xs ${t.r>0?'text-emerald-500':'text-red-400'}`}>{t.r>0?'+':''}{t.r}R</div>
                    <div className="text-[10px] text-gray-400">MFE {t.mfe}R / MAE {t.mae}R</div>
                  </div>
                  <div className="flex-shrink-0">
                    <span className={`text-[10px] px-2 py-1 rounded-lg font-medium ${t.result==='Win'?'bg-emerald-50 text-emerald-600':'bg-red-50 text-red-500'}`}>
                      {t.result==='Win'?'😊':''} {t.emotion}
                    </span>
                  </div>
                  <button className="text-gray-300 hover:text-gray-500"><MoreVertical size={14}/></button>
                </div>
              ))}
            </div>
            <button className="mt-3 w-full py-2 text-xs text-purple-600 border border-purple-200 rounded-xl hover:bg-purple-50 transition">
              ดูบันทึกทั้งหมด →
            </button>
          </div>

          {/* Screenshots section */}
          <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
            <div className="font-semibold text-sm text-gray-800 mb-3">ภาพประกอบการเทรด (Screenshots)</div>
            <div className="grid grid-cols-3 gap-3">
              {['Entry Screenshot','Exit Screenshot','Post-trade Review'].map(label=>(
                <div key={label}>
                  <div className="text-[10px] text-gray-400 mb-1">{label}</div>
                  <div className="grid grid-cols-2 gap-1">
                    {[1,2].map(i=>(
                      <div key={i} className="bg-gray-100 rounded-lg h-14 flex items-center justify-center text-gray-300 text-xl cursor-pointer hover:bg-purple-50 border border-dashed border-gray-200 transition">
                        📷
                      </div>
                    ))}
                    <div className="bg-purple-50 rounded-lg h-14 flex items-center justify-center text-purple-400 text-xl cursor-pointer hover:bg-purple-100 border border-dashed border-purple-200 transition col-span-2">
                      +
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Setup pie + Execution + New Trade Form */}
        <div className="space-y-4">
          {/* Execution Quality */}
          <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
            <div className="font-semibold text-sm text-gray-800 mb-3">คุณภาพการเทรด (Execution Quality)</div>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {[
                { label:'Entry Quality', score:78 },
                { label:'Exit Quality', score:74 },
                { label:'Rule Follow Rate', score:72 },
                { label:'Trade Mgmt Score', score:76 },
              ].map(q=>(
                <div key={q.label} className="text-center">
                  <div className="relative w-14 h-14 mx-auto mb-1">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="14" fill="none" stroke="#f0ebff" strokeWidth="4"/>
                      <circle cx="18" cy="18" r="14" fill="none" stroke="#7c5cbf" strokeWidth="4"
                        strokeDasharray={`${q.score * 0.88} 88`} strokeLinecap="round"/>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-bold text-gray-800">{q.score}</span>
                    </div>
                  </div>
                  <div className="text-[9px] text-gray-500 leading-tight">{q.label}</div>
                  <div className="text-[10px] font-bold text-gray-600">B</div>
                </div>
              ))}
            </div>
            <div className="bg-purple-50 rounded-xl p-3 border border-purple-100">
              <div className="text-xs font-semibold text-purple-700 mb-0.5">จุดเน้น: การจัดการออเดอร์เอียม</div>
              <div className="text-[10px] text-gray-500">การปรับออเดอร์ทำได้โดยสอดคล้องด้วยแมนเจอร์เทรดที่ดีเลย</div>
            </div>
          </div>

          {/* Setup Distribution */}
          <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
            <div className="font-semibold text-sm text-gray-800 mb-2">การกระจาย Setup</div>
            <div className="flex gap-3">
              <ResponsiveContainer width={90} height={90}>
                <PieChart>
                  <Pie data={setupDistribution} dataKey="value" cx="50%" cy="50%" innerRadius={22} outerRadius={42}>
                    {setupDistribution.map((_,i)=><Cell key={i} fill={setupColors[i]}/>)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-1">
                {setupDistribution.map((s,i)=>(
                  <div key={s.name} className="flex items-center justify-between text-[10px]">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full" style={{background:setupColors[i]}}/>{s.name}</span>
                    <span className="font-semibold">{s.value} ({s.pct}%)</span>
                  </div>
                ))}
                <div className="text-[10px] text-purple-600 font-semibold mt-1">⭐ Best: Breakout (+1.12R)</div>
              </div>
            </div>
          </div>

          {/* New Trade Form */}
          <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="font-semibold text-sm text-gray-800">บันทึกการเทรดรายใหม่</div>
              <ChevronDown size={14} className="text-gray-400"/>
            </div>
            <form onSubmit={handleSubmit} className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-gray-500 mb-0.5 block">Symbol</label>
                  <input value={newTrade.symbol} onChange={e=>setNewTrade(p=>({...p,symbol:e.target.value}))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-purple-400"/>
                </div>
                <div>
                  <label className="text-[10px] text-gray-500 mb-0.5 block">Side</label>
                  <div className="flex gap-1">
                    {['Long','Short'].map(s=>(
                      <button key={s} type="button" onClick={()=>setNewTrade(p=>({...p,side:s}))}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition ${newTrade.side===s?(s==='Long'?'bg-emerald-500 text-white':'bg-red-400 text-white'):'bg-gray-100 text-gray-600'}`}>
                        {s==='Long'?'▲ Long':'▼ Short'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-gray-500 mb-0.5 block">Session</label>
                  <select value={newTrade.session} onChange={e=>setNewTrade(p=>({...p,session:e.target.value}))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none">
                    <option value="">เลือก Session</option>
                    {['Asia','London','New York','Overlap'].map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-gray-500 mb-0.5 block">Strategy / Setup</label>
                  <select value={newTrade.strategy} onChange={e=>setNewTrade(p=>({...p,strategy:e.target.value}))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none">
                    <option value="">เป็น Breakout</option>
                    {['Breakout','Trend Follow','Reversal','Retest','Range'].map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[10px] text-gray-500 mb-0.5 block">Rule #</label>
                <div className="flex gap-1">
                  {['Win','Loss','บ๊ะ'].map(r=>(
                    <button key={r} type="button" onClick={()=>setNewTrade(p=>({...p,result:r}))}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition ${newTrade.result===r?'bg-purple-500 text-white':'bg-gray-100 text-gray-600'}`}>
                      {r}
                    </button>
                  ))}
                  <select className="flex-1 px-1 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none">
                    <option>เลือกาเหตุ</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[['MFE (R)','mfe','เป็น 1.25'],['MAE (R)','mae','เป็น -0.65'],['R-Multiple','r','เป็น 1.20']].map(([label,key,ph])=>(
                  <div key={key}>
                    <label className="text-[10px] text-gray-500 mb-0.5 block">{label}</label>
                    <input placeholder={ph} value={(newTrade as Record<string,string>)[key]}
                      onChange={e=>setNewTrade(p=>({...p,[key]:e.target.value}))}
                      className="w-full px-2 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-purple-400"/>
                  </div>
                ))}
              </div>
              <div>
                <label className="text-[10px] text-gray-500 mb-0.5 block">Notes</label>
                <textarea value={newTrade.notes} onChange={e=>setNewTrade(p=>({...p,notes:e.target.value}))}
                  placeholder="เพิ่มบันทึกการเทรด (Setup, Plan, สิ่งที่เรียน...)"
                  rows={2} className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-purple-400 resize-none"/>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={()=>setNewTrade({symbol:'XAUUSD',side:'Long',session:'',strategy:'',result:'Win',emotion:'',mfe:'',mae:'',r:'',notes:''})}
                  className="flex-1 py-2 rounded-xl text-xs text-gray-500 border border-gray-200 hover:bg-gray-50 transition">
                  ยกเลิก
                </button>
                <button type="submit"
                  className="flex-1 py-2 rounded-xl text-xs text-white font-semibold transition"
                  style={{background:'linear-gradient(135deg,#7c5cbf,#a78bfa)'}}>
                  บันทึกการเทรด
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

