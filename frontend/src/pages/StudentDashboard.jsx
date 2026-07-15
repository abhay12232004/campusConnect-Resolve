import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import { motion, AnimatePresence } from "framer-motion";
import CountUp from "react-countup";
import {
  PlusCircle, Clock, CheckCircle2, AlertCircle, ArrowRight, Activity,
  TrendingUp, Bell, Calendar, Zap, Award, ChevronRight
} from "lucide-react";
import { Sidebar } from "../components/Sidebar.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Badge } from "../components/ui/Badge.jsx";
import { cn } from "../lib/utils.js";
import { useTourGuide } from "../hooks/useTourGuide.js";

const StatusIcon = ({ status }) => {
  if (status === "Resolved") return <CheckCircle2 className="w-5 h-5 text-success" />;
  if (status === "In Review") return <Activity className="w-5 h-5 text-brass" />;
  return <Clock className="w-5 h-5 text-slate" />;
};

const SkeletonStatCard = () => (
  <div className="bg-inkLight/30 border border-white/5 rounded-2xl p-6 animate-pulse">
    <div className="w-16 h-4 bg-white/10 rounded mb-3" />
    <div className="w-12 h-10 bg-white/10 rounded" />
  </div>
);

const QuickAction = ({ icon: Icon, label, to, color, glow }) => (
  <Link to={to}>
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.02]",
        "hover:border-white/20 hover:bg-white/[0.04] transition-all duration-200 cursor-pointer group"
      )}
    >
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", color)}>
        <Icon className="w-5 h-5" />
      </div>
      <span className="text-sm font-medium text-parchment">{label}</span>
      <ChevronRight className="w-4 h-4 text-slate ml-auto group-hover:text-parchment transition-colors" />
    </motion.div>
  </Link>
);

const StudentDashboard = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState({ Pending: 0, "In Review": 0, Resolved: 0 });
  const [loading, setLoading] = useState(true);
  const { startTour, startAutoTourIfFirst } = useTourGuide();

  useEffect(() => {
    api.get("/complaints/mine").then(({ data }) => {
      setComplaints(data);
      const counts = { Pending: 0, "In Review": 0, Resolved: 0 };
      data.forEach((c) => { counts[c.status] = (counts[c.status] || 0) + 1; });
      setStats(counts);
      setLoading(false);
    });
    startAutoTourIfFirst();

    const handler = () => startTour();
    window.addEventListener("start-campus-tour", handler);
    return () => window.removeEventListener("start-campus-tour", handler);
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  const totalResolved = stats.Resolved;
  const total = stats.Pending + stats["In Review"] + stats.Resolved;
  const resolutionRate = total > 0 ? Math.round((totalResolved / total) * 100) : 0;

  return (
    <div className="min-h-screen bg-ink flex justify-center pt-24 pb-12 px-6">
      <div className="w-full max-w-7xl flex gap-8">
        <Sidebar id="tour-sidebar" />

        <div className="flex-1 max-w-5xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="flex items-end justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm text-slate">
                    {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                  </span>
                </div>
                <h1 className="font-display text-4xl font-bold text-parchment">
                  Hello, {user.name.split(" ")[0]} 👋
                </h1>
                <p className="text-slate mt-1">Here's your activity overview today.</p>
              </div>
              <Link id="tour-raise-btn" to="/student/new">
                <Button className="shadow-[0_0_20px_rgba(212,164,58,0.25)]">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Raise Complaint
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Stat Cards */}
          {loading ? (
            <div id="tour-stats" className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
              {[1, 2, 3].map(i => <SkeletonStatCard key={i} />)}
            </div>
          ) : (
            <motion.div
              id="tour-stats"
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8"
            >
              {[
                {
                  label: "Pending", count: stats.Pending, icon: Clock,
                  color: "text-slate", bg: "bg-white/5", border: "border-white/10",
                  glow: ""
                },
                {
                  label: "In Review", count: stats["In Review"], icon: Activity,
                  color: "text-brass", bg: "bg-brass/5", border: "border-brass/20",
                  glow: "shadow-[0_0_20px_rgba(212,164,58,0.1)]"
                },
                {
                  label: "Resolved", count: stats.Resolved, icon: CheckCircle2,
                  color: "text-success", bg: "bg-success/5", border: "border-success/20",
                  glow: "shadow-[0_0_20px_rgba(16,185,129,0.1)]"
                },
              ].map((stat) => (
                <motion.div key={stat.label} variants={item}>
                  <Card className={cn("p-6 relative overflow-hidden group hover:scale-[1.01] transition-transform duration-200", stat.glow)}>
                    <div className="absolute top-0 right-0 w-24 h-24 opacity-5 group-hover:opacity-10 transition-opacity">
                      <stat.icon className={cn("w-full h-full", stat.color)} />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate mb-3">{stat.label}</p>
                    <p className={cn("font-display text-5xl font-bold mb-1", stat.color)}>
                      <CountUp end={stat.count} duration={2} />
                    </p>
                    <div className={cn("mt-2 inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full", stat.bg)}>
                      <span className={stat.color}>
                        {stat.count === 0 ? "Nothing here" : stat.label.toLowerCase()}
                      </span>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activity - takes 2 cols */}
            <motion.div
              id="tour-activity"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-bold text-parchment">Recent Activity</h2>
                <Link to="/student/complaints" className="text-sm text-brass hover:text-brassLight flex items-center gap-1 transition-colors">
                  View all <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <Card className="overflow-hidden">
                {loading ? (
                  <div className="p-8 text-center">
                    <div className="space-y-4">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="flex gap-4 animate-pulse">
                          <div className="w-12 h-12 rounded-full bg-white/5 shrink-0" />
                          <div className="flex-1 space-y-2 py-1">
                            <div className="h-4 bg-white/10 rounded w-3/4" />
                            <div className="h-3 bg-white/5 rounded w-1/2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : complaints.length === 0 ? (
                  <div className="p-16 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4 border border-white/10">
                      <AlertCircle className="w-8 h-8 text-slate/50" />
                    </div>
                    <h3 className="text-lg font-semibold text-parchment mb-2">No complaints yet</h3>
                    <p className="text-slate text-sm max-w-xs mb-6">Raise a complaint and it'll be instantly routed to the right team.</p>
                    <Link to="/student/new">
                      <Button variant="outline" size="sm">Raise your first complaint</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-white/5">
                    {complaints.slice(0, 5).map((c) => (
                      <motion.div
                        key={c._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="p-5 hover:bg-white/[0.02] transition-colors flex items-center gap-4"
                      >
                        <div className={cn(
                          "w-11 h-11 rounded-full flex items-center justify-center border shrink-0",
                          c.status === "Resolved"
                            ? "bg-success/10 border-success/20"
                            : c.status === "In Review"
                              ? "bg-brass/10 border-brass/20"
                              : "bg-white/5 border-white/10"
                        )}>
                          <StatusIcon status={c.status} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-parchment truncate text-sm">{c.title}</h4>
                            <Badge variant={c.status === "Resolved" ? "success" : c.status === "In Review" ? "warning" : "default"} className="shrink-0">
                              {c.status}
                            </Badge>
                          </div>
                          <p className="text-xs text-slate truncate">{c.description}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xs text-parchment/70">{new Date(c.createdAt).toLocaleDateString()}</p>
                          <p className="text-[10px] text-brass mt-1 font-medium uppercase tracking-wider">{c.category}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </Card>
            </motion.div>

            {/* Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-5"
            >
              {/* Resolution Rate */}
              {!loading && total > 0 && (
                <Card className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-4 h-4 text-brass" />
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate">Resolution Rate</p>
                  </div>
                  <p className="font-display text-4xl font-bold text-parchment mb-3">
                    <CountUp end={resolutionRate} duration={2} suffix="%" />
                  </p>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${resolutionRate}%` }}
                      transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-brass to-brassLight rounded-full"
                    />
                  </div>
                  <p className="text-xs text-slate mt-2">{totalResolved} of {total} resolved</p>
                </Card>
              )}

              {/* Quick Actions */}
              <Card id="tour-quick-actions" className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate mb-3">Quick Actions</p>
                <div className="space-y-2">
                  <QuickAction icon={PlusCircle} label="Raise Complaint" to="/student/new" color="bg-brass/10 text-brass" />
                  <QuickAction icon={AlertCircle} label="View My Complaints" to="/student/complaints" color="bg-blue-500/10 text-blue-400" />
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
