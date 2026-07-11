import { useState, useEffect, useRef } from "react";
import {
  Menu, X, Trophy, Users, Swords, Target, Clock, ChevronRight,
  Instagram, Youtube, MessageCircle, Send, Crosshair, Flame,
  Shield, Star, Play
} from "lucide-react";

// ---------- Animated counter ----------
function Counter({ target, suffix = "", label }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1400;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.floor(eased * target));
            if (p < 1) requestAnimationFrame(tick);
            else setVal(target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl sm:text-4xl font-black text-white tabular-nums">
        {val.toLocaleString()}
        <span className="text-[#FF6A00]">{suffix}</span>
      </div>
      <div className="mt-1 text-[11px] sm:text-xs tracking-[0.2em] uppercase text-white/40">{label}</div>
    </div>
  );
}

// ---------- Reveal on scroll ----------
function Reveal({ children, className = "", delay = 0 }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries[0].isIntersecting && setVisible(true),
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function GlowButton({ children, variant = "solid", className = "", ...props }) {
  const base =
    "relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold text-sm tracking-wide uppercase transition-all duration-300 active:scale-95";
  const solid =
    "bg-[#FF6A00] text-black shadow-[0_0_20px_rgba(255,106,0,0.5)] hover:shadow-[0_0_35px_rgba(255,106,0,0.85)] hover:brightness-110";
  const outline =
    "border border-[#FF6A00]/60 text-[#FF6A00] hover:bg-[#FF6A00]/10 hover:border-[#FF6A00] hover:shadow-[0_0_20px_rgba(255,106,0,0.35)]";
  return (
    <button className={`${base} ${variant === "solid" ? solid : outline} ${className}`} {...props}>
      {children}
    </button>
  );
}

function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 hover:border-[#FF6A00]/40 transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      {children}
    </div>
  );
}

// countdown util
function useCountdown() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const next = new Date(now);
      next.setHours(24, 0, 0, 0);
      const diff = next - now;
      const h = String(Math.floor(diff / 3.6e6)).padStart(2, "0");
      const m = String(Math.floor((diff % 3.6e6) / 6e4)).padStart(2, "0");
      const s = String(Math.floor((diff % 6e4) / 1000)).padStart(2, "0");
      setTime(`${h}:${m}:${s}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function NayeKhiladi() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const countdown = useCountdown();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const navItems = ["Home", "Scrims", "Tournaments", "Teams", "Leaderboard", "Results", "Rules", "Contact"];

  const scrims = [
    { id: "S-104", map: "Erangel", time: "8:00 PM", slots: 12, cap: 16 },
    { id: "S-105", map: "Miramar", time: "9:30 PM", slots: 16, cap: 16 },
    { id: "S-106", map: "Sanhok", time: "11:00 PM", slots: 5, cap: 16 },
  ];

  const tournaments = [
    { name: "Rookie Rampage S1", prize: "₹50,000", entry: "Free", date: "18 Jul", tag: "FREE ENTRY" },
    { name: "Naye Khiladi Cup", prize: "₹2,00,000", entry: "₹200 / team", date: "25 Jul", tag: "PAID" },
    { name: "Weekend Warzone", prize: "₹15,000", entry: "Free", date: "13 Jul", tag: "FREE ENTRY" },
  ];

  const winners = [
    { rank: 1, team: "Ghost Squad", pts: 312, players: "4 Players" },
    { rank: 2, team: "Alpha Reapers", pts: 289, players: "4 Players" },
    { rank: 3, team: "Silent Wolves", pts: 271, players: "4 Players" },
  ];

  const testimonials = [
    { name: "Rohit \"Sniper\" V.", role: "Team Captain, Ghost Squad", quote: "Best scrim platform for beginners — clean rooms, no lag, fair results every single day." },
    { name: "Aisha K.", role: "Player, Silent Wolves", quote: "Went from zero tournament experience to placing top 3 in a month. The leaderboard keeps me motivated." },
    { name: "Dev \"Clutch\" S.", role: "IGL, Alpha Reapers", quote: "Room IDs on time, admins are active, and the prize payouts are always on schedule." },
  ];

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#0D0D0D] flex flex-col items-center justify-center gap-4">
        <div className="relative">
          <Crosshair className="w-14 h-14 text-[#FF6A00] animate-spin" style={{ animationDuration: "1.2s" }} />
          <div className="absolute inset-0 w-14 h-14 rounded-full bg-[#FF6A00]/20 blur-xl animate-pulse" />
        </div>
        <div className="text-white font-black tracking-[0.3em] text-sm">NAYE KHILADI</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white font-sans selection:bg-[#FF6A00] selection:text-black">
      <style>{`
        @keyframes floatSlow { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-14px)} }
        @keyframes gridMove { 0%{background-position:0 0} 100%{background-position:60px 60px} }
        .hero-grid {
          background-image: linear-gradient(rgba(255,106,0,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,106,0,0.08) 1px, transparent 1px);
          background-size: 60px 60px;
          animation: gridMove 6s linear infinite;
        }
        .float { animation: floatSlow 5s ease-in-out infinite; }
      `}</style>

      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0D0D0D]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-[#FF6A00] flex items-center justify-center shadow-[0_0_15px_rgba(255,106,0,0.6)]">
              <Crosshair className="w-5 h-5 text-black" />
            </div>
            <span className="font-black tracking-tight text-lg">NAYE <span className="text-[#FF6A00]">KHILADI</span></span>
          </div>

          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-wide uppercase text-white/70">
            {navItems.map((n) => (
              <a key={n} href="#" className="hover:text-[#FF6A00] transition-colors">{n}</a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button className="text-xs font-bold uppercase tracking-wide text-white/80 hover:text-[#FF6A00] transition-colors">Login</button>
            <GlowButton className="!px-5 !py-2 !text-xs">Register</GlowButton>
          </div>

          <button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0D0D0D] px-4 py-4 flex flex-col gap-3">
            {navItems.map((n) => (
              <a key={n} href="#" className="text-sm font-semibold uppercase tracking-wide text-white/70 hover:text-[#FF6A00]">{n}</a>
            ))}
            <div className="flex gap-3 pt-2">
              <button className="flex-1 border border-white/20 rounded-lg py-2 text-xs font-bold uppercase">Login</button>
              <GlowButton className="flex-1 !text-xs">Register</GlowButton>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-60" />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#FF6A00]/20 rounded-full blur-[100px]" />
        <div className="absolute top-40 -left-32 w-80 h-80 bg-[#FF6A00]/10 rounded-full blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FF6A00]/40 bg-[#FF6A00]/10 text-[#FF6A00] text-[11px] font-bold uppercase tracking-widest mb-6">
              <Flame className="w-3.5 h-3.5" /> Daily Scrims Live · 12 PM – 12 AM IST
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight">
              NAYE<br />
              <span className="text-[#FF6A00] [text-shadow:0_0_40px_rgba(255,106,0,0.6)]">KHILADI</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 text-base sm:text-xl text-white/60 max-w-2xl mx-auto font-medium">
              India's Beginner-Friendly BGMI Scrims & Tournament Platform
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
              <GlowButton>Register <ChevronRight className="w-4 h-4" /></GlowButton>
              <GlowButton variant="outline">Login</GlowButton>
              <GlowButton variant="outline">Join Scrims <Swords className="w-4 h-4" /></GlowButton>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
              <Counter target={4820} suffix="+" label="Players" />
              <Counter target={612} suffix="+" label="Teams" />
              <Counter target={38} suffix="" label="Tournaments" />
              <Counter target={215000} suffix="+" label="Prize (₹)" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* UPCOMING SCRIMS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <Reveal className="flex items-end justify-between mb-8">
          <div>
            <div className="text-[#FF6A00] text-xs font-bold uppercase tracking-widest mb-2">Today's Lineup</div>
            <h2 className="text-3xl sm:text-4xl font-black">Upcoming Scrims</h2>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-white/50 text-sm">
            <Clock className="w-4 h-4 text-[#FF6A00]" /> Next reset in <span className="text-white font-bold tabular-nums">{countdown}</span>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {scrims.map((s, i) => (
            <Reveal key={s.id} delay={i * 100}>
              <GlassCard>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-white/40 tracking-wider">{s.id}</span>
                  <span className="text-xs font-bold px-2 py-1 rounded bg-[#FF6A00]/15 text-[#FF6A00]">{s.map}</span>
                </div>
                <div className="text-2xl font-black mb-1">{s.time} <span className="text-sm font-medium text-white/40">IST</span></div>
                <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
                  <Users className="w-4 h-4" /> {s.slots}/{s.cap} Teams Registered
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden mb-4">
                  <div
                    className="h-full bg-[#FF6A00] shadow-[0_0_10px_rgba(255,106,0,0.7)] rounded-full transition-all"
                    style={{ width: `${(s.slots / s.cap) * 100}%` }}
                  />
                </div>
                <GlowButton className="w-full !py-2.5 !text-xs">
                  {s.slots >= s.cap ? "Slots Full" : "Register Slot"}
                </GlowButton>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TOURNAMENTS */}
      <section className="bg-white/[0.02] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <Reveal>
            <div className="text-[#FF6A00] text-xs font-bold uppercase tracking-widest mb-2">Compete For Glory</div>
            <h2 className="text-3xl sm:text-4xl font-black mb-8">Latest Tournaments</h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tournaments.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <GlassCard className="flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <Trophy className="w-6 h-6 text-[#FF6A00]" />
                    <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide ${
                      t.tag === "FREE ENTRY" ? "bg-green-500/15 text-green-400" : "bg-[#FF6A00]/15 text-[#FF6A00]"
                    }`}>{t.tag}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-3">{t.name}</h3>
                  <div className="space-y-1.5 text-sm text-white/50 mb-5 flex-1">
                    <div className="flex justify-between"><span>Prize Pool</span><span className="text-white font-bold">{t.prize}</span></div>
                    <div className="flex justify-between"><span>Entry Fee</span><span className="text-white font-semibold">{t.entry}</span></div>
                    <div className="flex justify-between"><span>Date</span><span className="text-white font-semibold">{t.date} 2026</span></div>
                  </div>
                  <GlowButton variant="outline" className="w-full !py-2.5 !text-xs">View Details</GlowButton>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WINNERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <Reveal>
          <div className="text-[#FF6A00] text-xs font-bold uppercase tracking-widest mb-2">Hall Of Fame</div>
          <h2 className="text-3xl sm:text-4xl font-black mb-8">This Week's Winners</h2>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-4">
          {winners.map((w, i) => (
            <Reveal key={w.team} delay={i * 100}>
              <GlassCard className={`text-center relative overflow-hidden ${w.rank === 1 ? "ring-1 ring-[#FF6A00]/50" : ""}`}>
                {w.rank === 1 && <div className="float absolute -top-4 -right-4 opacity-10"><Trophy className="w-28 h-28 text-[#FF6A00]" /></div>}
                <div className="relative">
                  <div className={`mx-auto w-14 h-14 rounded-full flex items-center justify-center mb-4 font-black text-xl ${
                    w.rank === 1 ? "bg-[#FF6A00] text-black shadow-[0_0_25px_rgba(255,106,0,0.7)]" : "bg-white/10 text-white"
                  }`}>#{w.rank}</div>
                  <h3 className="font-bold text-lg mb-1">{w.team}</h3>
                  <p className="text-xs text-white/40 mb-4">{w.players}</p>
                  <div className="text-2xl font-black text-[#FF6A00]">{w.pts} <span className="text-xs text-white/40 font-medium">PTS</span></div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white/[0.02] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <Reveal>
            <div className="text-[#FF6A00] text-xs font-bold uppercase tracking-widest mb-2">Player Voices</div>
            <h2 className="text-3xl sm:text-4xl font-black mb-8">What Players Say</h2>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-4">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <GlassCard className="h-full flex flex-col">
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-[#FF6A00] text-[#FF6A00]" />)}
                  </div>
                  <p className="text-sm text-white/70 flex-1 mb-4">"{t.quote}"</p>
                  <div>
                    <div className="font-bold text-sm">{t.name}</div>
                    <div className="text-xs text-white/40">{t.role}</div>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <Reveal>
          <Shield className="w-10 h-10 text-[#FF6A00] mx-auto mb-4" />
          <h2 className="text-3xl sm:text-5xl font-black mb-4">Ready to prove yourself?</h2>
          <p className="text-white/50 mb-8 max-w-lg mx-auto">Create your account, form your squad, and drop into your first scrim today.</p>
          <GlowButton className="!px-8 !py-4">Register Now <ChevronRight className="w-4 h-4" /></GlowButton>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-md bg-[#FF6A00] flex items-center justify-center">
                <Crosshair className="w-4 h-4 text-black" />
              </div>
              <span className="font-black">NAYE KHILADI</span>
            </div>
            <p className="text-xs text-white/40">India's home for beginner-friendly BGMI competition.</p>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Platform</div>
            <ul className="space-y-2 text-sm text-white/60">
              <li><a href="#" className="hover:text-[#FF6A00]">Scrims</a></li>
              <li><a href="#" className="hover:text-[#FF6A00]">Tournaments</a></li>
              <li><a href="#" className="hover:text-[#FF6A00]">Leaderboard</a></li>
              <li><a href="#" className="hover:text-[#FF6A00]">Rules</a></li>
            </ul>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Support</div>
            <ul className="space-y-2 text-sm text-white/60">
              <li><a href="#" className="hover:text-[#FF6A00]">Contact</a></li>
              <li><a href="#" className="hover:text-[#FF6A00]">Fair Play Policy</a></li>
              <li><a href="#" className="hover:text-[#FF6A00]">Terms</a></li>
            </ul>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Follow</div>
            <div className="flex gap-3">
              {[MessageCircle, Instagram, Youtube, Send].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-white/30">
          © 2026 Naye Khiladi. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
