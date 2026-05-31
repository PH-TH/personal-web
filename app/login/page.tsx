'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { login, demoLogin, isAuthenticated } from '@/lib/auth';
import {
  TrendingUp, Eye, EyeOff, BarChart2, Target, Star,
  CheckCircle2, AlertCircle, Loader2, ArrowRight, Zap,
  Shield, Activity,
} from 'lucide-react';

// ------- sparkle positions for the left panel -------
const SPARKS = [
  { top: '11%',  left: '7%',  s: 8, delay: 0 },
  { top: '27%',  left: '83%', s: 5, delay: 0.4 },
  { top: '44%',  left: '14%', s: 6, delay: 0.8 },
  { top: '61%',  left: '71%', s: 4, delay: 1.2 },
  { top: '78%',  left: '26%', s: 7, delay: 0.6 },
  { top: '17%',  left: '55%', s: 5, delay: 1.0 },
  { top: '91%',  left: '61%', s: 4, delay: 0.3 },
  { top: '35%',  left: '41%', s: 3, delay: 1.5 },
];

// ------- mini P/L area chart (static SVG preview) -------
function MiniChart() {
  const pts = [18, 32, 25, 42, 35, 54, 46, 60, 50, 68, 63, 78];
  const W = 220, H = 54, MAX = 100;
  const xs = pts.map((_, i) => (i / (pts.length - 1)) * W);
  const ys = pts.map(p => H - (p / MAX) * H);
  const line = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${ys[i].toFixed(1)}`).join(' ');
  const area = `${line} L${W} ${H} L0 ${H}Z`;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" className="w-full">
      <defs>
        <linearGradient id="lgFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#lgFill)" />
      <path d={line} stroke="#c4b5fd" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={xs[xs.length - 1]} cy={ys[ys.length - 1]} r={3.5} fill="#a78bfa" />
      <circle cx={xs[xs.length - 1]} cy={ys[ys.length - 1]} r={6} fill="#a78bfa" fillOpacity={0.2} />
    </svg>
  );
}

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError]       = useState('');
  const [fieldErr, setFieldErr] = useState({ email: '', password: '' });
  const [loading, setLoading]   = useState(false);
  const [toast, setToast]       = useState('');

  useEffect(() => {
    if (isAuthenticated()) router.replace('/dashboard');
  }, [router]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  }

  function validate() {
    const e = { email: '', password: '' };
    if (!email)               e.email    = 'Email is required';
    else if (!isValidEmail(email)) e.email = 'Enter a valid email address';
    if (!password)            e.password = 'Password is required';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters';
    setFieldErr(e);
    return !e.email && !e.password;
  }

  function handleLogin(ev: React.FormEvent) {
    ev.preventDefault();
    setError('');
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      const res = login(email, password);
      if (res.ok) {
        showToast('Signed in successfully!');
        setTimeout(() => router.push('/dashboard'), 900);
      } else {
        setError(res.error ?? 'Something went wrong. Please try again.');
        setLoading(false);
      }
    }, 700);
  }

  function handleDemo() {
    setLoading(true);
    setTimeout(() => {
      demoLogin();
      showToast('Demo session started!');
      setTimeout(() => router.push('/dashboard'), 900);
    }, 500);
  }

  // ── shared field error message ──────────────────────────────────────────────
  function FieldError({ msg }: { msg: string }) {
    return (
      <AnimatePresence>
        {msg && (
          <motion.p
            key="err"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            style={{ overflow: 'hidden' }}
            className="flex items-center gap-1.5 mt-1.5 text-rose-500 text-xs"
          >
            <AlertCircle size={11} className="flex-shrink-0" />
            {msg}
          </motion.p>
        )}
      </AnimatePresence>
    );
  }

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--background, #f5f3ff)' }}>

      {/* ── Left visual panel ───────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, x: -32 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="hidden lg:flex w-[55%] relative overflow-hidden flex-col justify-between p-12"
        style={{ background: 'linear-gradient(140deg, #3b0a7a 0%, #6d28c9 42%, #9d6cf5 75%, #c4a9ff 100%)' }}
      >
        {/* Ambient orbs */}
        <div className="absolute rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ width: 360, height: 360, background: 'radial-gradient(circle, #c4b5fd, transparent)', top: '-12%', right: '-10%' }} />
        <div className="absolute rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ width: 280, height: 280, background: 'radial-gradient(circle, #7c3aed, transparent)', bottom: '8%', left: '-6%' }} />

        {/* Sparkle diamonds */}
        {SPARKS.map((sp, i) => (
          <motion.div
            key={i}
            className="absolute pointer-events-none"
            style={{ top: sp.top, left: sp.left, width: sp.s, height: sp.s,
              background: 'rgba(255,255,255,0.85)', borderRadius: 1, transform: 'rotate(45deg)' }}
            animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.8, 1.25, 0.8] }}
            transition={{ duration: 2.8, repeat: Infinity, delay: sp.delay, ease: 'easeInOut' }}
          />
        ))}

        {/* Branding & headline */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.55 }}
            className="flex items-center gap-3 mb-10"
          >
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center border border-white/30">
              <TrendingUp size={20} color="white" />
            </div>
            <div>
              <div className="text-white font-bold text-xl tracking-tight">Alpha Trader</div>
              <div className="text-purple-200 text-xs font-medium">Pro Dashboard · 2025</div>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.55 }}
            className="text-[2.35rem] font-bold text-white leading-[1.18] mb-4 tracking-tight"
          >
            Your Personal<br />Trading Operating<br />System
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.42, duration: 0.5 }}
            className="text-purple-200/90 text-base mb-7"
          >
            จัดการชีวิต การเทรด ความเสี่ยง และเป้าหมายในที่เดียว
          </motion.p>

          {/* Feature pills */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52, duration: 0.45 }}
            className="flex flex-wrap gap-2"
          >
            {([
              { Icon: Activity, label: 'Trade Journal' },
              { Icon: Shield,   label: 'Risk Management' },
              { Icon: Zap,      label: 'Analytics' },
            ] as { Icon: React.ElementType; label: string }[]).map(({ Icon, label }) => (
              <div key={label}
                className="flex items-center gap-1.5 bg-white/10 backdrop-blur border border-white/20 rounded-full px-3 py-1.5">
                <Icon size={11} className="text-purple-200" />
                <span className="text-white/80 text-xs font-medium">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dashboard preview card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.65 }}
          className="relative z-10 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-white/55 text-[10px] font-semibold uppercase tracking-widest">
              Dashboard Preview
            </span>
            <span className="text-emerald-400 text-xs font-medium bg-emerald-400/10 border border-emerald-400/20 rounded-full px-2 py-0.5">
              ● Live
            </span>
          </div>

          {/* KPI row */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { label: 'Trading Readiness', value: '82/100', pct: 82, barColor: 'bg-emerald-400', textClass: 'text-white' },
              { label: 'Monthly P/L',       value: '+$8,742', pct: null, barColor: '', textClass: 'text-emerald-400' },
              { label: 'Discipline Score',  value: '86',      pct: 86, barColor: 'bg-purple-300', textClass: 'text-white' },
            ].map(kpi => (
              <div key={kpi.label} className="bg-white/15 rounded-xl p-3 text-center">
                <div className="text-purple-200/80 text-[10px] mb-1 leading-tight">{kpi.label}</div>
                <div className={`font-bold text-[1.05rem] stat-num ${kpi.textClass}`}>{kpi.value}</div>
                {kpi.pct !== null && (
                  <div className="w-full bg-white/20 rounded-full h-1 mt-2">
                    <div className={`${kpi.barColor} h-1 rounded-full transition-all`} style={{ width: `${kpi.pct}%` }} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mini area chart */}
          <div className="mb-3">
            <div className="text-white/45 text-[10px] mb-1.5 font-medium">P/L Curve — 30 days</div>
            <MiniChart />
          </div>

          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[BarChart2, Target, Star].map((Icon, i) => (
                <div key={i} className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
                  <Icon size={11} color="white" />
                </div>
              ))}
            </div>
            <span className="text-white/38 text-xs">Analytics · Journal · Review</span>
          </div>
        </motion.div>

        <div className="text-white/22 text-xs relative z-10">
          Alpha Trader Dashboard · Local mock auth · No real data stored
        </div>
      </motion.div>

      {/* ── Right login card ─────────────────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#6d28c9,#a78bfa)' }}>
              <TrendingUp size={18} color="white" />
            </div>
            <div className="text-purple-900 font-bold text-xl">Alpha Trader</div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, ease: 'easeOut' }}
            className="bg-white rounded-3xl border border-purple-100 p-8"
            style={{ boxShadow: '0 20px 56px rgba(124,92,191,0.13), 0 1px 3px rgba(124,92,191,0.07)' }}
          >
            <h1 className="text-2xl font-bold text-gray-900 mb-1 tracking-tight">Welcome back</h1>
            <p className="text-gray-500 text-sm mb-7">Sign in to continue your trading dashboard</p>

            <form onSubmit={handleLogin} className="space-y-4" noValidate>

              {/* Email field */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setFieldErr(p => ({ ...p, email: '' })); }}
                  placeholder="traderalpha@example.com"
                  className={[
                    'w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2',
                    fieldErr.email
                      ? 'border-rose-300 bg-rose-50/40 focus:border-rose-400 focus:ring-rose-100'
                      : 'border-gray-200 focus:border-purple-400 focus:ring-purple-100',
                  ].join(' ')}
                />
                <FieldError msg={fieldErr.email} />
              </div>

              {/* Password field */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Password</label>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={e => { setPassword(e.target.value); setFieldErr(p => ({ ...p, password: '' })); }}
                    placeholder="••••••••"
                    className={[
                      'w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 pr-12',
                      fieldErr.password
                        ? 'border-rose-300 bg-rose-50/40 focus:border-rose-400 focus:ring-rose-100'
                        : 'border-gray-200 focus:border-purple-400 focus:ring-purple-100',
                    ].join(' ')}
                  />
                  <button type="button" onClick={() => setShowPw(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition">
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <FieldError msg={fieldErr.password} />
              </div>

              {/* Remember me + Forgot password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}
                    className="w-4 h-4 accent-purple-600 rounded" />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm text-gray-400 line-through select-none">Forgot password</span>
                  <span className="text-[10px] bg-amber-50 text-amber-600 font-semibold border border-amber-200 px-1.5 py-0.5 rounded-full">
                    Soon
                  </span>
                </div>
              </div>

              {/* Global auth error */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    key="global-err"
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2 bg-rose-50 border border-rose-200 text-rose-600 text-sm px-4 py-3 rounded-xl"
                  >
                    <AlertCircle size={15} className="flex-shrink-0" />
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sign In button */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={loading ? {} : { scale: 1.012 }}
                whileTap={loading ? {} : { scale: 0.988 }}
                className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-opacity flex items-center justify-center gap-2 disabled:opacity-70"
                style={{ background: 'linear-gradient(135deg,#6d28c9,#9d6cf5)' }}
              >
                {loading
                  ? <><Loader2 size={15} className="animate-spin" /> Signing in…</>
                  : <><span>Sign In</span><ArrowRight size={14} /></>
                }
              </motion.button>

              {/* Demo Login button */}
              <motion.button
                type="button"
                onClick={handleDemo}
                disabled={loading}
                whileHover={loading ? {} : { scale: 1.012 }}
                whileTap={loading ? {} : { scale: 0.988 }}
                className="w-full py-3 rounded-xl text-purple-700 font-semibold text-sm border-2 border-purple-200 hover:bg-purple-50/70 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
              >
                <Zap size={14} className="text-purple-500" />
                Demo Login — no credentials needed
              </motion.button>
            </form>

            <div className="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-400">
              Alpha Trader Dashboard · Local mock auth
            </div>
          </motion.div>

          {/* Credentials hint */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.4 }}
            className="mt-4 bg-white/72 backdrop-blur rounded-2xl p-4 border border-purple-100"
            style={{ boxShadow: '0 4px 16px rgba(124,92,191,0.07)' }}
          >
            <div className="flex items-center gap-1.5 mb-2">
              <div className="w-4 h-4 rounded-full bg-purple-100 flex items-center justify-center">
                <CheckCircle2 size={10} className="text-purple-600" />
              </div>
              <span className="text-xs text-purple-600 font-semibold">Demo Credentials</span>
            </div>
            <div className="text-xs text-gray-500 space-y-0.5">
              <div>Email:&nbsp;
                <span className="font-mono text-gray-700 bg-gray-100 px-1 rounded">traderalpha@example.com</span>
              </div>
              <div>Password:&nbsp;
                <span className="font-mono text-gray-700 bg-gray-100 px-1 rounded">alpha1234</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Success toast ─────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="fixed bottom-6 right-6 bg-emerald-500 text-white px-5 py-3 rounded-2xl shadow-xl text-sm font-medium z-50 flex items-center gap-2"
          >
            <CheckCircle2 size={15} />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
