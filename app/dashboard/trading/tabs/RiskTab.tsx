'use client';
import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const riskAssets = [
  { asset:'XAUUSD', risk:1.0, exposure:8.2, correlation:'Low', color:'#f59e0b' },
  { asset:'NAS100', risk:0.8, exposure:6.1, correlation:'Medium', color:'#10b981' },
  { asset:'EURUSD', risk:0.5, exposure:4.3, correlation:'Low', color:'#38bdf8' },
  { asset:'BTCUSD', risk:1.2, exposure:9.8, correlation:'High', color:'#f97316' },
  { asset:'GBPUSD', risk:0.6, exposure:5.0, correlation:'Medium', color:'#8b5cf6' },
];

export default function RiskTab() {
  const [riskPct, setRiskPct] = useState('1');
  const [accountSize, setAccountSize] = useState('127450');
  const [sl, setSl] = useState('50');
  const riskAmt = (parseFloat(accountSize)||0) * (parseFloat(riskPct)||0) / 100;
  const posSize = sl !== '0' ? (riskAmt / parseFloat(sl)||0).toFixed(2) : '–';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Position Sizing Calculator */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-semibold text-sm text-gray-800 mb-4">Position Sizing Calculator</div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Account Size ($)</label>
              <input value={accountSize} onChange={e=>setAccountSize(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-purple-400"/>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Risk per Trade (%)</label>
              <input value={riskPct} onChange={e=>setRiskPct(e.target.value)} type="number" min="0.1" max="5" step="0.1"
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-purple-400"/>
              <input type="range" min="0.1" max="5" step="0.1" value={riskPct}
                onChange={e=>setRiskPct(e.target.value)}
                className="w-full mt-2 accent-purple-600"/>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Stop Loss (pips / points)</label>
              <input value={sl} onChange={e=>setSl(e.target.value)} type="number"
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-purple-400"/>
            </div>
          </div>
          <div className="mt-4 p-4 bg-purple-50 rounded-xl border border-purple-100 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Risk Amount</span>
              <span className="font-bold text-purple-700">${riskAmt.toLocaleString(undefined,{maximumFractionDigits:2})}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Position Size</span>
              <span className="font-bold text-purple-700">{posSize} lots</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Max Risk %</span>
              <span className="font-bold text-emerald-500">{riskPct}%</span>
            </div>
          </div>
        </div>

        {/* Exposure Chart */}
        <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
          <div className="font-semibold text-sm text-gray-800 mb-4">Asset Exposure & Risk</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={riskAssets} layout="vertical" barCategoryGap="25%">
              <XAxis type="number" tick={{fontSize:8,fill:'#9ca3af'}} axisLine={false} tickLine={false}
                tickFormatter={v=>`${v}%`}/>
              <YAxis type="category" dataKey="asset" tick={{fontSize:9,fill:'#6b7280'}} axisLine={false} tickLine={false} width={55}/>
              <Tooltip formatter={(v:number)=>[`${v}%`]}/>
              <Bar dataKey="exposure" radius={[0,5,5,0]}>
                {riskAssets.map((a,i)=><Cell key={i} fill={a.color}/>)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {riskAssets.map(a=>(
              <div key={a.asset} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{background:a.color}}/>
                  <span className="text-gray-700 font-medium">{a.asset}</span>
                </span>
                <span className="text-gray-400">Risk: {a.risk}% · Corr: {a.correlation}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Drawdown Buffer */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
            <div className="font-semibold text-sm text-gray-800 mb-3">Drawdown Buffer</div>
            <div className="space-y-3">
              {[
                { label:'Current DD', val:-4.62, max:-12.35, color:'#f43f5e' },
                { label:'Daily Loss Used', val:820, max:1820, color:'#f97316' },
                { label:'Weekly Loss Used', val:1200, max:5000, color:'#fbbf24' },
              ].map(b=>(
                <div key={b.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500">{b.label}</span>
                    <span className="font-semibold text-gray-700">
                      {typeof b.val === 'number' && b.val < 0 ? `${b.val}%` : `$${b.val.toLocaleString()}`}
                    </span>
                  </div>
                  <div className="bg-gray-100 rounded-full h-2">
                    <div className="h-2 rounded-full" style={{
                      width:`${Math.abs(typeof b.val==='number'&&b.val<0?b.val/b.max*100:b.val/b.max*100)}%`,
                      background:b.color
                    }}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
            <div className="font-semibold text-sm text-gray-800 mb-3">Compounding Projection</div>
            <div className="space-y-2 text-xs">
              {[
                { period:'1 Month', proj:'$134,520', growth:'+5.5%' },
                { period:'3 Months', proj:'$149,800', growth:'+17.5%' },
                { period:'6 Months', proj:'$178,200', growth:'+39.8%' },
                { period:'1 Year', proj:'$238,400', growth:'+87.0%' },
              ].map(c=>(
                <div key={c.period} className="flex justify-between items-center p-2 rounded-lg bg-gray-50">
                  <span className="text-gray-500">{c.period}</span>
                  <span className="font-semibold text-gray-700">{c.proj}</span>
                  <span className="text-emerald-500 font-semibold">{c.growth}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
