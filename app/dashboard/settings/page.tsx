'use client';
import { useState } from 'react';
import TopBar from '@/components/TopBar';

const TABS = ['General','Appearance Lock','Notifications','Trading Defaults','Data & Backup','Import Sources','Privacy & Protection'];

export default function SettingsPage() {
  const [tab, setTab] = useState('General');
  const [form, setForm] = useState({ name:'Trader Alpha', email:'traderalpha@example.com', timezone:'Asia/Bangkok', currency:'USD', lang:'th' });

  return (
    <div>
      <TopBar title="Settings" subtitle="ปรับตั้งค่าแดชบอร์ดของคุณ"/>
      <div className="flex gap-4">
        {/* Sidebar */}
        <div className="w-48 flex-shrink-0 bg-white rounded-2xl p-2 border border-purple-50 shadow-sm h-fit">
          {TABS.map(t=>(
            <button key={t} onClick={()=>setTab(t)}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm mb-0.5 transition ${tab===t?'bg-purple-100 text-purple-700 font-medium':'text-gray-500 hover:bg-purple-50'}`}>
              {t}
            </button>
          ))}
        </div>
        {/* Content */}
        <div className="flex-1 bg-white rounded-2xl p-6 border border-purple-50 shadow-sm">
          {tab === 'General' && (
            <div className="space-y-4 max-w-lg">
              <div className="font-semibold text-gray-800 mb-4">General Settings</div>
              {[
                { label:'Display Name', key:'name', type:'text' },
                { label:'Email', key:'email', type:'email' },
              ].map(f=>(
                <div key={f.key}>
                  <label className="text-xs font-medium text-gray-600 mb-1.5 block">{f.label}</label>
                  <input type={f.type} value={(form as Record<string,string>)[f.key]}
                    onChange={e=>setForm(p=>({...p,[f.key]:e.target.value}))}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-purple-400"/>
                </div>
              ))}
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1.5 block">Timezone</label>
                <select value={form.timezone} onChange={e=>setForm(p=>({...p,timezone:e.target.value}))}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none">
                  <option>Asia/Bangkok</option><option>UTC</option><option>America/New_York</option><option>Europe/London</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1.5 block">Currency</label>
                <select value={form.currency} onChange={e=>setForm(p=>({...p,currency:e.target.value}))}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none">
                  <option>USD</option><option>EUR</option><option>THB</option>
                </select>
              </div>
              <button className="px-6 py-2.5 text-white text-sm font-semibold rounded-xl"
                style={{background:'linear-gradient(135deg,#7c5cbf,#a78bfa)'}}>
                Save Settings
              </button>
            </div>
          )}
          {tab === 'Data & Backup' && (
            <div className="space-y-4 max-w-lg">
              <div className="font-semibold text-gray-800 mb-4">Data & Backup</div>
              <div className="space-y-3">
                <button className="w-full py-3 rounded-xl border border-emerald-200 text-emerald-600 text-sm font-medium hover:bg-emerald-50 transition">
                  📤 Export All Data (JSON)
                </button>
                <button className="w-full py-3 rounded-xl border border-blue-200 text-blue-600 text-sm font-medium hover:bg-blue-50 transition">
                  📊 Export Trades (CSV)
                </button>
                <button className="w-full py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition">
                  📥 Import Data (JSON)
                </button>
                <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                  <div className="text-sm font-semibold text-red-500 mb-1">Danger Zone</div>
                  <div className="text-xs text-gray-500 mb-3">ล้างข้อมูลทั้งหมดออกจาก localStorage</div>
                  <button onClick={()=>{ if(confirm('ยืนยันการล้างข้อมูล?')) localStorage.clear(); }}
                    className="px-4 py-2 bg-red-500 text-white text-xs rounded-lg hover:bg-red-600 transition">
                    Clear All Data
                  </button>
                </div>
              </div>
            </div>
          )}
          {!['General','Data & Backup'].includes(tab) && (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
              <div className="text-4xl mb-3">⚙️</div>
              <div className="font-medium text-gray-600 mb-1">{tab}</div>
              <div className="text-sm">Coming soon — กำลังพัฒนาอยู่</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
