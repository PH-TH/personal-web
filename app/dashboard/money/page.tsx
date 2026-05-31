'use client';

import { useMemo, useState } from 'react';
import TopBar from '@/components/TopBar';
import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CalendarClock, PiggyBank, PlusCircle, ReceiptText, Wallet } from 'lucide-react';
import {
  MonthKey,
  expenseBreakdown,
  getMonthStats,
  moneyTransactions,
  monthOptions,
  monthlyCashFlowSeries,
} from '@/data/life-dashboard-mock';
import StatCard from '@/components/StatCard';

const TABS = ['Overview', 'Cash Flow', 'Expenses', 'Savings', 'Planning'] as const;
type MoneyTab = (typeof TABS)[number];

const expenseColors = ['#7c5cbf', '#38bdf8', '#10b981', '#f59e0b', '#f97316', '#f43f5e'];

export default function MoneyPage() {
  const [activeTab, setActiveTab] = useState<MoneyTab>('Overview');
  const [selectedMonth, setSelectedMonth] = useState<MonthKey>('2026-05');
  const [toast, setToast] = useState('');

  const selected = useMemo(() => getMonthStats(selectedMonth), [selectedMonth]);
  const upcomingBills = moneyTransactions.filter((item) => item.status === 'Scheduled').length;

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 1700);
  };

  return (
    <div>
      <TopBar title="Money" subtitle="จัดกระแสเงินสด วางแผนรายจ่าย และเร่งความมั่นคงทางการเงินแบบเห็นภาพ" />

      {/* Tabs — top of page */}
      <div className="mb-4 overflow-x-auto rounded-2xl border border-purple-100/70 bg-white/80 p-2 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="flex min-w-max items-center gap-2">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`h-10 rounded-xl px-4 text-[12px] font-extrabold whitespace-nowrap transition ${
              activeTab === tab
                ? 'bg-purple-100 text-purple-700 shadow-[inset_0_-2px_0_rgba(124,58,237,0.45)] dark:bg-purple-500/20 dark:text-purple-300'
                : 'text-slate-500 hover:bg-purple-50 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-purple-500/10'
            }`}
          >
            {tab}
          </button>
        ))}
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <select
              value={selectedMonth}
              onChange={(event) => setSelectedMonth(event.target.value as MonthKey)}
              className="h-10 rounded-xl border border-purple-100 bg-white px-3 text-[12px] font-semibold text-slate-600 outline-none focus:border-purple-300 dark:border-white/10 dark:bg-[#181a2c] dark:text-slate-200"
            >
              {monthOptions.map((option) => (
                <option key={option.key} value={option.key}>
                  {option.label}
                </option>
              ))}
            </select>
            <button onClick={() => showToast('Transaction form opened')} className="h-10 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-4 text-[12px] font-bold text-white">
              <PlusCircle size={14} className="mr-1 inline" />
              Add Entry
            </button>
          </div>
        </div>
      </div>

      {/* Card review — below tabs, semantic colors */}
      <div className="mb-4 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        <StatCard index={0} status="good" title="Monthly Income" value={`$${selected.income.toLocaleString()}`} note="รวมรายรับเดือนนี้" icon={<Wallet size={15} color="#fff" />} />
        <StatCard index={1} status="danger" title="Monthly Expenses" value={`$${selected.expenses.toLocaleString()}`} note="ควบคุมค่าใช้จ่ายหลัก" icon={<ReceiptText size={15} color="#fff" />} />
        <StatCard index={2} status="info" title="Net Cash Flow" value={`$${selected.netCashFlow.toLocaleString()}`} note="สภาพคล่องเป็นบวก" icon={<PiggyBank size={15} color="#fff" />} />
        <StatCard index={3} status="premium" title="Savings Rate" value={`${selected.savingsRate}%`} note="เดินตามเป้า 40%" icon={<PiggyBank size={15} color="#fff" />} />
        <StatCard index={4} status="warn" title="Upcoming Bills" value={`${upcomingBills}`} note="ต้องจ่ายใน 7 วัน" icon={<CalendarClock size={15} color="#fff" />} />
      </div>

      {activeTab === 'Overview' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <section className="rounded-2xl border border-purple-100/70 bg-white p-5 shadow-sm xl:col-span-2">
              <h3 className="mb-3 text-[15px] font-bold text-slate-900">Cash Flow Jan-May</h3>
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyCashFlowSeries}>
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="income" fill="#10b981" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="expenses" fill="#f97316" radius={[6, 6, 0, 0]} />
                    <Line dataKey="cashFlow" type="monotone" stroke="#7c3aed" strokeWidth={2} dot={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="rounded-2xl border border-purple-100/70 bg-white p-5 shadow-sm">
              <h3 className="mb-3 text-[15px] font-bold text-slate-900">Expense Breakdown</h3>
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={expenseBreakdown} dataKey="amount" nameKey="category" innerRadius={55} outerRadius={84}>
                      {expenseBreakdown.map((item, index) => (
                        <Cell key={item.category} fill={expenseColors[index % expenseColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-1 text-[11px]">
                {expenseBreakdown.map((item, index) => (
                  <div key={item.category} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-600">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: expenseColors[index % expenseColors.length] }} />
                      {item.category}
                    </span>
                    <span className="font-semibold text-slate-800">${item.amount}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {activeTab === 'Cash Flow' && (
        <section className="rounded-2xl border border-purple-100/70 bg-white p-5 shadow-sm">
          <h3 className="mb-3 text-[15px] font-bold text-slate-900">Monthly Cash Flow Details</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] uppercase tracking-wide text-slate-400">
                  <th className="pb-2">Month</th>
                  <th className="pb-2">Income</th>
                  <th className="pb-2">Expenses</th>
                  <th className="pb-2">Savings</th>
                  <th className="pb-2">Cash Flow</th>
                </tr>
              </thead>
              <tbody>
                {monthlyCashFlowSeries.map((row) => (
                  <tr key={row.month} className="border-b border-slate-50 text-[12px]">
                    <td className="py-2 font-semibold text-slate-800">{row.month}</td>
                    <td className="py-2 text-emerald-600">${row.income.toLocaleString()}</td>
                    <td className="py-2 text-rose-500">${row.expenses.toLocaleString()}</td>
                    <td className="py-2 text-cyan-600">${row.savings.toLocaleString()}</td>
                    <td className="py-2 font-semibold text-slate-900">${row.cashFlow.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeTab === 'Expenses' && (
        <section className="rounded-2xl border border-purple-100/70 bg-white p-5 shadow-sm">
          <h3 className="mb-3 text-[15px] font-bold text-slate-900">Expense Categories</h3>
          <div className="space-y-3">
            {expenseBreakdown.map((item, index) => (
              <div key={item.category}>
                <div className="mb-1 flex justify-between text-[12px] font-semibold text-slate-700">
                  <span>{item.category}</span>
                  <span>${item.amount} ({item.pct}%)</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full" style={{ width: `${item.pct}%`, backgroundColor: expenseColors[index % expenseColors.length] }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'Savings' && (
        <section className="rounded-2xl border border-purple-100/70 bg-white p-5 shadow-sm">
          <h3 className="mb-3 text-[15px] font-bold text-slate-900">Savings Goals</h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {[
              { goal: 'Emergency Fund', current: 8000, target: 10000, due: '2026-12-31', color: 'from-emerald-500 to-teal-500' },
              { goal: 'Travel Fund', current: 2400, target: 5000, due: '2026-10-31', color: 'from-blue-500 to-indigo-500' },
              { goal: 'Education Budget', current: 3200, target: 4500, due: '2026-09-30', color: 'from-purple-500 to-fuchsia-500' },
              { goal: 'Trading Reserve', current: 6000, target: 8000, due: '2026-08-30', color: 'from-orange-500 to-rose-500' },
            ].map((item) => {
              const pct = Math.round((item.current / item.target) * 100);
              return (
                <div key={item.goal} className="rounded-xl border border-slate-100 bg-slate-50/60 p-3">
                  <div className="text-[12px] font-semibold text-slate-800">{item.goal}</div>
                  <div className="mt-1 text-[11px] text-slate-500">
                    ${item.current.toLocaleString()} / ${item.target.toLocaleString()}
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-slate-100">
                    <div className={`h-2 rounded-full bg-gradient-to-r ${item.color}`} style={{ width: `${pct}%` }} />
                  </div>
                  <div className="mt-1 text-[10px] text-slate-500">Target: {item.due}</div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {activeTab === 'Planning' && (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          <section className="xl:col-span-2 rounded-2xl border border-purple-100/70 bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-[15px] font-bold text-slate-900">Recent Transactions</h3>
            <div className="space-y-2">
              {moneyTransactions.map((item) => (
                <div key={item.id} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-3 py-2">
                  <ReceiptText size={16} className="text-slate-400" />
                  <div className="flex-1">
                    <div className="text-[12px] font-semibold text-slate-800">{item.title}</div>
                    <div className="text-[10px] text-slate-500">{item.date} · {item.category}</div>
                  </div>
                  <div className={`text-[12px] font-bold ${item.amount >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                    {item.amount >= 0 ? '+' : ''}${Math.abs(item.amount).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-2xl border border-purple-100/70 bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-[15px] font-bold text-slate-900">Quick Planning</h3>
            <div className="space-y-2">
              {[
                { icon: Wallet, label: 'Plan Monthly Budget' },
                { icon: PiggyBank, label: 'Top-up Emergency Fund' },
                { icon: CalendarClock, label: 'Schedule Bill Reminder' },
                { icon: ReceiptText, label: 'Export Expense Report' },
              ].map((action) => (
                <button
                  key={action.label}
                  onClick={() => showToast(`${action.label} opened`)}
                  className="flex h-10 w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-[12px] font-semibold text-slate-600 hover:border-purple-300"
                >
                  <action.icon size={14} className="text-purple-500" />
                  {action.label}
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {toast && (
        <div className="fixed right-6 top-6 z-50 rounded-xl border border-purple-200 bg-white px-4 py-2 text-[12px] font-semibold text-purple-700 shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
