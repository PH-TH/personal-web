'use client';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import {
  propFirmAccounts, fundingCostData, fundingIncomeData, capitalDistribution,
} from '@/lib/mockData';
import KpiCard from '@/components/KpiCard';
import { CheckCircle, AlertTriangle, Wallet, Gift, RefreshCw, TrendingUp } from 'lucide-react';

const kpis = [
  { title: 'Active Challenges', value: '4', change: 'กำลังทำอยู่', positive: true, icon: <CheckCircle size={14} color="#10b981"/>, iconBg:'#d1fae5', color:'#10b981' },
  { title: 'Funded Accounts', value: '3', change: 'จาก 8 บัญชี', positive: true, icon: <Wallet size={14} color="#7c5cbf"/>, iconBg:'#ede9ff', color:'#7c5cbf' },
  { title: 'Total Challenge Cost', value: '$7,980.00', change: 'รวมค่าใช้จ่ายทั้งหมด', positive: false, icon: <RefreshCw size={14} color="#f97316"/>, iconBg:'#fff7ed', color:'#f97316' },
  { title: 'Total Payout Received', value: '$24,672.50', change: 'รวมเงินที่ข้าได้รับ', positive: true, icon: <Gift size={14} color="#10b981"/>, iconBg:'#d1fae5', color:'#10b981' },
  { title: 'Average Pass Rate', value: '66.7%', change: 'ผ่านมา 12 บัญชี', positive: true, icon: <TrendingUp size={14} color="#38bdf8"/>, iconBg:'#e0f2fe', color:'#38bdf8' },
  { title: 'Rule Risk Alerts', value: '2', change: 'กำลังเฝ้าระวังอยู่', positive: false, icon: <AlertTriangle size={14} color="#f43f5e"/>, iconBg:'#fff1f2', color:'#f43f5e' },
];

const statusColors: Record<string, string> = {
  Active: '#10b981', Funded: '#7c5cbf', Failed: '#f43f5e',
};

const payoutMethods = [
  { name: 'Wise', days: '1–2 วัน', icon: '💸' },
  { name: 'Deel', days: '2–3 วัน', icon: '💳' },
  { name: 'Rise', days: '2–4 วัน', icon: '📈' },
  { name: 'Bank Transfer', days: '3–5 วัน', icon: '🏦' },
  { name: 'Crypto (USDT)', days: 'ทันที', icon: '🔷' },
];

export default function FundingTab() {
  return (
    <div className="space-y-4">
      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {kpis.map(k => <KpiCard key={k.title} {...k}/>)}
      </div>

      {/* Section header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-800">ภาพรวมบัญชีทุนสอบและ Funding</h3>
        <button className="text-xs text-purple-600 hover:underline">ดูทั้งหมด →</button>
      </div>

      {/* Prop firm cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {propFirmAccounts.map(acc=>(
          <div key={acc.id} className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                  style={{background:acc.color}}>
                  {acc.logo}
                </div>
                <div>
                  <div className="font-bold text-xs text-gray-800">{acc.firm}</div>
                  <span className="text-[10px] bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded font-medium">{acc.type}</span>
                </div>
              </div>
              <span className="text-[10px] font-semibold px-2 py-1 rounded-full"
                style={{background:statusColors[acc.status]+'20',color:statusColors[acc.status]}}>
                ● {acc.status}
              </span>
            </div>

            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Account Size</span>
              <span>Phase</span>
            </div>
            <div className="flex justify-between text-xs font-semibold text-gray-800 mb-3">
              <span>${acc.size.toLocaleString()}</span>
              <span>{acc.phase}</span>
            </div>

            {/* Progress */}
            <div className="text-[10px] text-gray-400 mb-1">ความคืบหน้าของเป้าหมาย {acc.progress}%</div>
            <div className="bg-gray-100 rounded-full h-2 mb-3">
              <div className="h-2 rounded-full transition-all"
                style={{width:`${acc.progress}%`, background: acc.status==='Failed'?'#f43f5e':acc.status==='Funded'?'#7c5cbf':'#10b981'}}/>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div>
                <div className="text-gray-400">เป้าหมายกำไร</div>
                <div className="font-semibold text-gray-700">${acc.profitTarget.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-gray-400">กำไรปัจจุบัน</div>
                <div className={`font-semibold ${acc.currentProfit>=0?'text-emerald-500':'text-red-400'}`}>
                  {acc.currentProfit>=0?'+':''}${acc.currentProfit.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-gray-400">Daily Loss คงเหลือ</div>
                <div className="font-semibold text-emerald-500">${acc.dailyLoss.toLocaleString()} ({acc.dailyLossPct}%)</div>
              </div>
              <div>
                <div className="text-gray-400">Max Drawdown คงเหลือ</div>
                <div className="font-semibold text-emerald-500">${acc.maxDD.toLocaleString()} ({acc.maxDDPct}%)</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Cost Donut */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-semibold text-sm text-gray-800 mb-1">สรุปต้นทุนการสอบ</div>
          <div className="text-center my-1">
            <div className="text-2xl font-bold text-gray-800">$7,980</div>
            <div className="text-xs text-gray-400">รวมต้นทุน USD</div>
          </div>
          <ResponsiveContainer width="100%" height={130}>
            <PieChart>
              <Pie data={fundingCostData} dataKey="value" cx="50%" cy="50%" innerRadius={32} outerRadius={55}>
                {fundingCostData.map((d,i)=><Cell key={i} fill={d.color}/>)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1">
            {fundingCostData.map(d=>(
              <div key={d.name} className="flex items-center justify-between text-[10px]">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{background:d.color}}/>{d.name}</span>
                <span className="font-semibold">${d.value.toLocaleString()} ({d.pct}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Income chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-semibold text-sm text-gray-800 mb-1">รายได้และการตตอน/ ผลตอบแทน (ทั้งหมด)</div>
          <div className="flex gap-3 text-xs text-gray-500 mb-3">
            <span className="flex items-center gap-1"><span className="w-4 h-0.5 border-t-2 border-dashed border-gray-400 inline-block"/>ยอดสะสมต้นทุน</span>
            <span className="flex items-center gap-1"><span className="w-4 h-0.5 bg-emerald-500 inline-block"/>รับแล้ว</span>
          </div>
          <div className="flex justify-between text-xs font-semibold mb-3">
            <span className="text-gray-800">ยอดสะสมต้นทุน <span className="text-red-400">$28,530</span></span>
            <span>รับแล้ว <span className="text-emerald-500">$24,672.50</span></span>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={fundingIncomeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f5f3ff"/>
              <XAxis dataKey="date" tick={{fontSize:9,fill:'#9ca3af'}} axisLine={false} tickLine={false}/>
              <YAxis tickFormatter={v=>`$${(v/1000).toFixed(0)}K`} tick={{fontSize:9,fill:'#9ca3af'}} axisLine={false} tickLine={false} width={35}/>
              <Tooltip formatter={(v:number)=>[`$${v.toLocaleString()}`]}/>
              <Line type="monotone" dataKey="cost" stroke="#9ca3af" strokeWidth={1.5} strokeDasharray="5 3" dot={false}/>
              <Line type="monotone" dataKey="received" stroke="#10b981" strokeWidth={2} dot={{fill:'#10b981',r:3}}/>
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Capital dist donut */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-semibold text-sm text-gray-800 mb-2">การกระจายเงินทุน</div>
          <div className="text-center text-lg font-bold text-gray-800 mb-1">$394,000</div>
          <div className="text-xs text-gray-400 text-center mb-2">รวม</div>
          <ResponsiveContainer width="100%" height={110}>
            <PieChart>
              <Pie data={capitalDistribution} dataKey="value" cx="50%" cy="50%" innerRadius={28} outerRadius={50}>
                {capitalDistribution.map((d,i)=><Cell key={i} fill={d.color}/>)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-1">
            {capitalDistribution.map(d=>(
              <div key={d.name} className="flex items-center justify-between text-[10px]">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{background:d.color}}/>{d.name}</span>
                <span className="font-semibold">{d.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Risk accounts */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={14} color="#f97316"/>
            <span className="font-semibold text-sm text-gray-800">บัญชีเสี่ยงและเตือน</span>
          </div>
          <div className="space-y-3">
            {[
              { firm:'High Stakes', sub:'TOPSTEP $100K', label:'Daily Loss คงเหลือ', val:'$980', pct:49, color:'#f43f5e' },
              { firm:'Verification', sub:'FTMO $200K', label:'Max DD คงเหลือ', val:'$4,560', pct:76, color:'#f97316' },
            ].map(r=>(
              <div key={r.firm} className="bg-orange-50 rounded-xl p-3 border border-orange-100">
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-red-500">{r.firm}</span>
                  <span className="text-gray-500">{r.sub}</span>
                </div>
                <div className="text-[10px] text-gray-500 mb-1">{r.label}</div>
                <div className="flex items-center gap-2">
                  <div className="bg-gray-200 rounded-full h-1.5 flex-1">
                    <div className="h-1.5 rounded-full" style={{width:`${r.pct}%`, background:r.color}}/>
                  </div>
                  <span className="text-xs font-bold text-gray-700">{r.val} ({r.pct}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payout methods */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-semibold text-sm text-gray-800 mb-3">ช่องทางการรับเงิน / ผลตอบแทนที่รองรับ</div>
          <div className="grid grid-cols-3 gap-3">
            {payoutMethods.map(p=>(
              <div key={p.name} className="flex flex-col items-center bg-purple-50 rounded-xl p-3 border border-purple-100">
                <div className="text-2xl mb-1">{p.icon}</div>
                <div className="text-xs font-semibold text-gray-700">{p.name}</div>
                <div className="text-[10px] text-gray-400">{p.days}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Next step */}
        <div className="bg-yellow-50 rounded-2xl p-5 border border-yellow-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-yellow-500 text-lg">⭐</span>
            <span className="font-semibold text-sm text-gray-800">แนะนำการดำเนินการต่อไป</span>
          </div>
          <div className="font-bold text-sm text-purple-700 mb-3">โฟกัสบัญชี FTMO $200K (Verification)</div>
          <div className="space-y-2 text-xs text-gray-600">
            <div className="flex items-center gap-2"><span className="text-purple-500">🎯</span> จุดเน้น: ลด Drawdown 2.2%</div>
            <div className="flex items-center gap-2"><span className="text-purple-500">📋</span> สิ่งที่ต้องทำ: เส้นทางตรง SAK USD</div>
            <div className="flex items-center gap-2"><span className="text-purple-500">💡</span> Daily Loss: วางแผนก่อน Daily Loss</div>
            <div className="flex items-center gap-2"><span className="text-purple-500">⚡</span> Manage Risk: ด้วย Risk:Reward สม่ำเสมอ</div>
          </div>
          <button className="mt-4 w-full py-2.5 bg-purple-600 text-white text-xs font-semibold rounded-xl hover:bg-purple-700 transition">
            + ดำเนินการดอกกับบัญชี FTMO
          </button>
        </div>
      </div>
    </div>
  );
}
