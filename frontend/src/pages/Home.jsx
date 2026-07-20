import { useState, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { Footer } from "../components/Footer.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { cn } from "../lib/utils.js";
import {
  Building, Utensils, BookOpen, Wrench, Library, Bus,
  ShieldCheck, Stethoscope, FileText, GraduationCap, Briefcase,
  PackageSearch, Wifi, Zap, Droplet, ArrowRight, CheckCircle2,
  ChevronDown, Star, TrendingUp, Activity, Shield, Quote
} from "lucide-react";

const ThreeHero = lazy(() => import("../components/ThreeHero.jsx"));

const stats = [
  { value: 2500, label: "Complaints Raised", suffix: "+" },
  { value: 96, label: "Resolution Rate", suffix: "%" },
  { value: 45, label: "Departments", suffix: "" },
  { value: 1200, label: "Active Students", suffix: "+" },
];

const features = [
  { icon: Building, title: "Hostel", desc: "Room maintenance & facility issues" },
  { icon: Utensils, title: "Mess", desc: "Food quality & hygiene" },
  { icon: BookOpen, title: "Academics", desc: "Course & scheduling issues" },
  { icon: Wrench, title: "Infrastructure", desc: "Campus repairs" },
  { icon: Library, title: "Library", desc: "Books & access" },
  { icon: Bus, title: "Transport", desc: "Bus timings & routes" },
  { icon: ShieldCheck, title: "Security", desc: "Safety & ID cards" },
  { icon: Stethoscope, title: "Medical", desc: "Health center" },
  { icon: FileText, title: "Examination", desc: "Results & admit cards" },
  { icon: GraduationCap, title: "Scholarship", desc: "Financial aid" },
  { icon: Briefcase, title: "Placement Cell", desc: "Jobs & internships" },
  { icon: PackageSearch, title: "Lost & Found", desc: "Recover items" },
  { icon: Wifi, title: "Internet", desc: "WiFi issues" },
  { icon: Zap, title: "Electricity", desc: "Power & repairs" },
  { icon: Droplet, title: "Water", desc: "Supply & coolers" },
];

const steps = [
  { num: "01", title: "Submit Complaint", desc: "Describe your issue. Use AI Enhance to write it perfectly." },
  { num: "02", title: "Smart Routing", desc: "Auto-classified and sent to the right team instantly." },
  { num: "03", title: "Staff Acts", desc: "Department reviews and starts resolution." },
  { num: "04", title: "You Get Updated", desc: "Real-time notifications keep you informed." },
  { num: "05", title: "Resolved & Rated", desc: "Close the loop with feedback." },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "B.Tech 3rd Year",
    dept: "Hostel",
    rating: 5,
    text: "My room's water heater complaint was resolved in 2 days. No paperwork, no running around. Just submitted and tracked it live.",
    avatar: "PS",
    color: "from-purple-500 to-blue-500"
  },
  {
    name: "Arjun Mehta",
    role: "M.Tech Student",
    dept: "Library",
    rating: 5,
    text: "Found my lost ID card through the Lost & Found board. Someone posted it within hours of me losing it. Incredible platform.",
    avatar: "AM",
    color: "from-brass to-orange-500"
  },
  {
    name: "Sneha Rao",
    role: "B.Sc 2nd Year",
    dept: "Mess",
    rating: 4,
    text: "Reported a hygiene issue in the mess and got an acknowledgment the same day. The transparency is what sets this apart.",
    avatar: "SR",
    color: "from-emerald-500 to-teal-500"
  },
];

const faqs = [
  {
    q: "How does AI routing work?",
    a: "When you submit a complaint, our system auto-assigns it to the right department's staff member — picking the one with the fewest open tickets for fastest resolution. You can also use the ✨ AI Enhance button in the complaint form to auto-improve your description using Gemini AI."
  },
  {
    q: "Can I track my complaint in real-time?",
    a: "Yes. You receive live socket notifications whenever your complaint status changes — from Pending to In Review to Resolved."
  },
  {
    q: "How do I claim a lost item?",
    a: "Visit the Lost & Found board. Click 'Claim' on your item and the system securely connects you with the finder to arrange pickup."
  },
  {
    q: "Is my data secure?",
    a: "All complaints are tied to your student ID with JWT-based auth. Only the assigned staff member can view your personal details."
  },
];

const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/8 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left focus:outline-none"
      >
        <span className="font-medium text-parchment text-base pr-4">{q}</span>
        <ChevronDown className={cn("w-5 h-5 text-slate shrink-0 transition-transform duration-300", open && "rotate-180")} />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="pb-5 text-slate leading-relaxed text-sm">{a}</p>
      </motion.div>
    </div>
  );
};

export default function Home() {
  return (
    <div className="bg-ink min-h-screen selection:bg-brass/30 selection:text-brassLight overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background layers */}
        <Suspense fallback={<div className="absolute inset-0 bg-ink" />}>
          <ThreeHero />
        </Suspense>
        
        <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brass/5 rounded-full blur-3xl pointer-events-none animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none animate-float-delayed" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brass/10 border border-brass/25 mb-8 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm font-medium text-brass tracking-wide">Smart Routing · Real-time · Free</span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6 text-parchment">
              Campus issues,{" "}
              <span className="text-gradient-gold block">resolved instantly.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate max-w-2xl mx-auto mb-10 leading-relaxed">
              CampusConnect Resolve routes your complaint to the exact department in seconds — no paperwork, no waiting rooms, no lost emails.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link to="/register">
                <Button size="lg" className="glow-brass w-full sm:w-auto">
                  Start Resolving Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Staff Portal
                </Button>
              </Link>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="text-center bg-inkLight/40 backdrop-blur-md border border-white/5 rounded-2xl p-4 shadow-xl"
                >
                  <p className="font-display text-3xl md:text-4xl font-bold text-parchment">
                    <CountUp end={s.value} duration={2.5} enableScrollSpy scrollSpyOnce />
                    <span className="text-brass">{s.suffix}</span>
                  </p>
                  <p className="text-xs text-slate uppercase tracking-widest mt-1">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
          >
            <span className="text-[10px] text-parchment tracking-widest uppercase">Scroll</span>
            <div className="w-px h-10 bg-gradient-to-b from-parchment to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-28 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(212,164,58,0.04),transparent)] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs text-brass uppercase tracking-widest font-semibold mb-3">The Process</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-parchment mb-4">From report to resolution</h2>
            <p className="text-slate text-lg max-w-xl mx-auto">Five simple steps. Fully automated routing.</p>
          </div>

          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-brass/60 via-brass/20 to-transparent hidden md:block" />
            <div className="space-y-10">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex gap-8 items-start"
                >
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-brass/10 border border-brass/25 flex items-center justify-center glow-brass-sm">
                    <span className="font-display text-sm font-bold text-brass">{step.num}</span>
                  </div>
                  <div className="pt-2">
                    <h3 className="font-display text-xl font-semibold text-parchment mb-1">{step.title}</h3>
                    <p className="text-slate">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── LIVE ACTIVITY ── */}
      <section className="py-24 border-y border-white/5 bg-inkLight/10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs text-brass uppercase tracking-widest font-semibold mb-3">Real-Time</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-parchment mb-5">Watch the campus improve</h2>
            <p className="text-slate text-lg mb-8 leading-relaxed">
              Every resolved complaint creates a transparent digital trail. Students, staff, and admins always see the full picture.
            </p>
            <ul className="space-y-4">
              {[
                "Hostel WiFi repaired — Block C",
                "Wallet returned in Library",
                "Classroom 402 projector fixed",
                "Mess hygiene complaint resolved",
                "Lost ID card claimed by owner",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                  <span className="text-parchment text-sm">{item}</span>
                  <span className="text-slate text-xs ml-auto">{i + 1}m ago</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Mock Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Card className="p-1 shadow-[0_0_60px_rgba(212,164,58,0.08)] hover:shadow-[0_0_80px_rgba(212,164,58,0.12)] transition-shadow duration-500">
              <div className="bg-ink/60 rounded-xl p-5 border border-white/5">
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/5">
                  <div>
                    <p className="text-xs text-slate uppercase tracking-wider">Platform Analytics</p>
                    <p className="text-parchment font-semibold mt-0.5">Live Overview</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    <span className="text-xs text-success">Live</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { label: "Total", value: "2,547", color: "text-parchment" },
                    { label: "Resolved", value: "2,445", color: "text-success" },
                    { label: "In Review", value: "68", color: "text-brass" },
                    { label: "Pending", value: "34", color: "text-slate" },
                  ].map((s, i) => (
                    <div key={i} className="bg-white/[0.03] rounded-xl p-3 border border-white/5">
                      <p className="text-xs text-slate mb-1">{s.label}</p>
                      <p className={cn("font-display text-2xl font-bold", s.color)}>{s.value}</p>
                    </div>
                  ))}
                </div>
                {/* Fake chart bars */}
                <div className="space-y-2">
                  {[
                    { dept: "Hostel", pct: 75 },
                    { dept: "Mess", pct: 55 },
                    { dept: "Academics", pct: 88 },
                    { dept: "Transport", pct: 42 },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-xs text-slate w-20 shrink-0">{row.dept}</span>
                      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${row.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          className="h-full bg-gradient-to-r from-brass to-brassLight rounded-full"
                        />
                      </div>
                      <span className="text-xs text-slate w-8 text-right">{row.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES GRID ── */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs text-brass uppercase tracking-widest font-semibold mb-3">Coverage</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-parchment mb-4">Every department covered</h2>
            <p className="text-slate text-lg max-w-2xl mx-auto">From a broken bulb to a lost ID, we route it to the exact person responsible.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: (i % 5) * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className="group h-full bg-white/[0.02] border border-white/8 rounded-2xl p-5 hover:bg-white/[0.05] hover:border-brass/40 transition-all duration-300 relative overflow-hidden cursor-default">
                  <div className="absolute inset-0 bg-gradient-to-br from-brass/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <feature.icon className="w-7 h-7 text-brass mb-3 relative z-10 group-hover:scale-110 transition-transform duration-200" />
                  <h3 className="font-semibold text-parchment text-sm mb-1 relative z-10">{feature.title}</h3>
                  <p className="text-xs text-slate relative z-10 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-28 bg-inkLight/10 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs text-brass uppercase tracking-widest font-semibold mb-3">Students Love It</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-parchment mb-4">Trusted by students</h2>
            <p className="text-slate text-lg max-w-xl mx-auto">Real stories from real students across departments.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 h-full flex flex-col hover:border-brass/30 transition-all duration-300">
                  <Quote className="w-8 h-8 text-brass/30 mb-4" />
                  <p className="text-slate text-sm leading-relaxed flex-1 mb-6">"{t.text}"</p>
                  <div className="flex items-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map(n => (
                      <Star key={n} className={cn("w-4 h-4", n <= t.rating ? "text-brass fill-brass" : "text-white/20")} />
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <div className={cn("w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xs font-bold shrink-0", t.color)}>
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-parchment text-sm font-semibold">{t.name}</p>
                      <p className="text-slate text-xs">{t.role} · {t.dept}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-28">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs text-brass uppercase tracking-widest font-semibold mb-3">FAQ</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-parchment">Questions?</h2>
          </div>
          <Card className="p-2 divide-y divide-white/5">
            {faqs.map((faq, i) => (
              <div key={i} className="px-4">
                <FAQItem q={faq.q} a={faq.a} />
              </div>
            ))}
          </Card>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brass/10 via-transparent to-blue-500/5 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(212,164,58,0.15)_1px,transparent_1px)] bg-[size:24px_24px] opacity-30 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold text-parchment mb-6 leading-tight">
              Ready to resolve your <span className="text-gradient-gold">first complaint?</span>
            </h2>
            <p className="text-slate text-lg mb-10 max-w-2xl mx-auto">
              Join thousands of students. No downloads. No waiting. Just results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="glow-brass w-full sm:w-auto">
                  Create Free Account
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Sign In
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
