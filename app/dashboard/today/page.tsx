'use client';
import { useState } from 'react';
import TopBar from '@/components/TopBar';
import { CheckCircle2, Circle, Plus, Trash2 } from 'lucide-react';

const initial = [
  { id:1, text:'ตรวจสอบ Macro & News ก่อน Session', done:true, cat:'Trading' },
  { id:2, text:'ทบทวน Backtest ของ ICT Silver Bullet', done:true, cat:'Trading' },
  { id:3, text:'บันทึก Journal ของเมื่อวาน', done:false, cat:'Trading' },
  { id:4, text:'ออกกำลังกาย 30 นาที', done:false, cat:'Health' },
  { id:5, text:'อ่านหนังสือ 20 หน้า', done:false, cat:'Learning' },
  { id:6, text:'ตรวจสอบ P&L รายวัน', done:false, cat:'Review' },
];

const catColors: Record<string,string> = { Trading:'#7c5cbf', Health:'#10b981', Learning:'#38bdf8', Review:'#f97316' };

export default function TodayPage() {
  const [tasks, setTasks] = useState(initial);
  const [newTask, setNewTask] = useState('');
  const [cat, setCat] = useState('Trading');

  function toggle(id: number) {
    setTasks(t=>t.map(x=>x.id===id?{...x,done:!x.done}:x));
  }
  function add(e: React.FormEvent) {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks(t=>[...t,{id:Date.now(),text:newTask,done:false,cat}]);
    setNewTask('');
  }
  function remove(id: number) {
    setTasks(t=>t.filter(x=>x.id!==id));
  }
  const done = tasks.filter(t=>t.done).length;
  const total = tasks.length;

  return (
    <div>
      <TopBar title="Today" subtitle="วางแผนและติดตามงานประจำวัน"/>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          {/* Progress */}
          <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <div className="font-semibold text-gray-800">Daily Progress</div>
              <span className="text-purple-700 font-bold text-sm">{done}/{total}</span>
            </div>
            <div className="bg-gray-100 rounded-full h-3">
              <div className="bg-purple-500 h-3 rounded-full transition-all" style={{width:`${total?done/total*100:0}%`}}/>
            </div>
            <div className="text-xs text-gray-400 mt-1">{total>0?Math.round(done/total*100):0}% เสร็จแล้ว</div>
          </div>
          {/* Tasks */}
          <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
            <div className="font-semibold text-gray-800 mb-3">Tasks วันนี้</div>
            <div className="space-y-2">
              {tasks.map(t=>(
                <div key={t.id} className={`flex items-center gap-3 p-3 rounded-xl border transition group ${t.done?'bg-gray-50 border-gray-100 opacity-60':'bg-white border-gray-100 hover:border-purple-200'}`}>
                  <button onClick={()=>toggle(t.id)}>
                    {t.done?<CheckCircle2 size={18} className="text-purple-500"/>:<Circle size={18} className="text-gray-300 hover:text-purple-400 transition"/>}
                  </button>
                  <span className={`flex-1 text-sm ${t.done?'line-through text-gray-400':'text-gray-700'}`}>{t.text}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                    style={{background:catColors[t.cat]+'20',color:catColors[t.cat]}}>
                    {t.cat}
                  </span>
                  <button onClick={()=>remove(t.id)} className="opacity-0 group-hover:opacity-100 transition text-red-300 hover:text-red-500">
                    <Trash2 size={14}/>
                  </button>
                </div>
              ))}
            </div>
            {/* Add task */}
            <form onSubmit={add} className="mt-3 flex gap-2">
              <input value={newTask} onChange={e=>setNewTask(e.target.value)}
                placeholder="เพิ่มงานใหม่..."
                className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-purple-400"/>
              <select value={cat} onChange={e=>setCat(e.target.value)}
                className="px-2 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none">
                {Object.keys(catColors).map(c=><option key={c}>{c}</option>)}
              </select>
              <button type="submit" className="w-9 h-9 flex items-center justify-center rounded-xl text-white"
                style={{background:'linear-gradient(135deg,#7c5cbf,#a78bfa)'}}>
                <Plus size={16}/>
              </button>
            </form>
          </div>
        </div>
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-purple-50 shadow-sm">
            <div className="font-semibold text-gray-800 mb-3">Daily Check-in</div>
            <div className="space-y-3">
              {[
                { label:'Mood วันนี้', options:['😊','😐','😔','🔥','😴'] },
                { label:'Energy Level', options:['⚡⚡⚡','⚡⚡','⚡','🪫'] },
              ].map(s=>(
                <div key={s.label}>
                  <div className="text-xs text-gray-500 mb-1.5">{s.label}</div>
                  <div className="flex gap-2">
                    {s.options.map(o=>(
                      <button key={o} className="text-xl hover:scale-125 transition-transform">{o}</button>
                    ))}
                  </div>
                </div>
              ))}
              <textarea placeholder="โน้ตประจำวัน..."
                rows={3} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-purple-400 resize-none"/>
              <button className="w-full py-2.5 rounded-xl text-white text-sm font-semibold"
                style={{background:'linear-gradient(135deg,#7c5cbf,#a78bfa)'}}>
                บันทึก Check-in
              </button>
            </div>
          </div>
          <div className="bg-purple-50 rounded-2xl p-4 border border-purple-100">
            <div className="font-semibold text-purple-700 text-sm mb-2">Trading Session Today</div>
            <div className="space-y-1.5 text-xs text-gray-600">
              <div className="flex justify-between"><span>London Session</span><span className="text-green-500">08:00 – 16:00</span></div>
              <div className="flex justify-between"><span>New York Session</span><span className="text-blue-500">16:00 – 00:00</span></div>
              <div className="flex justify-between"><span>News High Impact</span><span className="text-red-400">14:30 UTC</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
