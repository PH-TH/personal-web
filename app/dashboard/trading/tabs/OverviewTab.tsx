'use client';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { equityCurveData, recentTrades } from '@/lib/mockData';
import KpiCard from '@/components/KpiCard';
import { DollarSign, Target, Shield, TrendingUp, Award, Zap, Gauge, Brain, ShieldCheck, Crown, AlertTriangle, LineChart } from 'lucide-react';

const kpis = [
  { title: 'Total Capital', value: '$127,450.68', change: '+2.34% today', positive: true, icon: <DollarSign size={14} color="#10b981"/>, iconBg:'#d1fae5', color:'#10b981' },
  { title: 'Monthly P&L', value: '+$12,874.23', change: '+7.36%', positive: true, icon: <TrendingUp size={14} color="#7c5cbf"/>, iconBg:'#ede9ff', color:'#7c5cbf' },
  { title: 'Win Rate', value: '61.54%', change: '+5.21%', positive: true, icon: <Target size={14} color="#f59e0b"/>, iconBg:'#fef3c7', color:'#f59e0b' },
  { title: 'Profit Factor', value: '1.87', change: '+0.28R', positive: true, icon: <Award size={14} color="#38bdf8"/>, iconBg:'#e0f2fe', color:'#38bdf8' },
  { title: 'Active Challenges', value: '4', change: 'กำลังทำอยู่', positive: true, icon: <Zap size={14} color="#a78bfa"/>, iconBg:'#ede9ff', color:'#a78bfa' },
  { title: 'Max Drawdown', value: '-12.35%', change: '-2.11%', positive: false, icon: <Shield size={14} color="#f43f5e"/>, iconBg:'#fff1f2', color:'#f43f5e' },
];

export default function OverviewTab() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {kpis.map(k=><KpiCard key={k.title} {...k}/>)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-semibold text-sm text-gray-800 mb-3 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-purple-100 flex items-center justify-center"><LineChart size={13} className="text-purple-600"/></span>
            Equity Curve
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={equityCurveData}>
              <defs>
                <linearGradient id="ov" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c5cbf" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#7c5cbf" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ebff"/>
              <XAxis dataKey="date" tick={{fontSize:9,fill:'#9ca3af'}} axisLine={false} tickLine={false}/>
              <YAxis tickFormatter={v=>`${(v/1000).toFixed(0)}K`} tick={{fontSize:9,fill:'#9ca3af'}} axisLine={false} tickLine={false} width={35}/>
              <Tooltip formatter={(v:number)=>[`$${v.toLocaleString()}`]}/>
              <Area type="monotone" dataKey="equity" stroke="#7c5cbf" strokeWidth={2} fill="url(#ov)" dot={false}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-3">
          {[
            { label:'Trading Readiness', val:82, color:'#10b981', icon:<Gauge size={14} color="#10b981"/>, bg:'#d1fae5' },
            { label:'Psychology Score', val:78, color:'#7c5cbf', icon:<Brain size={14} color="#7c5cbf"/>, bg:'#ede9ff' },
            { label:'Discipline Score', val:86, color:'#38bdf8', icon:<ShieldCheck size={14} color="#38bdf8"/>, bg:'#e0f2fe' },
            { label:'Best Edge', val:'Breakout', isText:true, icon:<Crown size={14} color="#f59e0b"/>, bg:'#fef3c7' },
            { label:'Worst Risk', val:'BTCUSD', isText:true, icon:<AlertTriangle size={14} color="#f43f5e"/>, bg:'#fff1f2' },
          ].map(s=>(
            <div key={s.label} className="bg-white rounded-xl p-3 border border-purple-50 shadow-sm flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs text-gray-500">
                <span className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{background:s.bg}}>{s.icon}</span>
                {s.label}
              </span>
              {s.isText
                ? <span className="text-xs font-bold text-purple-700">{s.val}</span>
                : (
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-100 rounded-full h-1.5">
                      <div className="h-1.5 rounded-full" style={{width:`${s.val}%`,background:s.color}}/>
                    </div>
                    <span className="text-xs font-bold text-gray-700">{s.val}</span>
                  </div>
                )
              }
            </div>
          ))}
        </div>
      </div>
      {/* Recent Trades Preview */}
      <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <div className="font-semibold text-sm text-gray-800">การเทรดล่าสุด</div>
          <button className="text-xs text-purple-600 hover:underline">ดูใน Journal →</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {recentTrades.map(t=>(
            <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${t.result==='Win'?'bg-emerald-400':'bg-red-400'}`}/>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-gray-700">{t.asset} <span className={t.side==='LONG'?'text-emerald-500':'text-red-400'}>{t.side}</span></div>
                <div className="text-[10px] text-gray-400">{t.setup} · {t.session}</div>
              </div>
              <div className={`text-xs font-bold ${t.r>0?'text-emerald-500':'text-red-400'}`}>{t.r>0?'+':''}{t.r}R</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
