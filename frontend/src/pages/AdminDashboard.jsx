import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, CartesianGrid, AreaChart, Area
} from "recharts";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import api from "../api/axios.js";
import ComplaintCard from "../components/ComplaintCard.jsx";
import { Sidebar } from "../components/Sidebar.jsx";
import { Card } from "../components/ui/Card.jsx";
import { cn } from "../lib/utils.js";
import {
  TrendingUp, AlertTriangle, CheckCircle2, Clock, Star,
  Activity, BarChart2, Package, Users, RefreshCw, ChevronRight
} from "lucide-react";

const CHART_COLORS = ["#D4A43A", "#60A5FA", "#34D399", "#F87171", "#A78BFA", "#FB923C"];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-inkLight border border-white/10 rounded-xl p-3 shadow-xl">
      <p className="text-xs text-slate uppercase tracking-wider mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-sm font-semibold" style={{ color: p.color || "#D4A43A" }}>
          {p.value} {p.name || "complaints"}
        </p>
      ))}
    </div>
  );
};

const KPICard = ({ label, value, icon: Icon, index, color = "text-brass", bg = "bg-brass/10", prefix = "", suffix = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay: index * 0.06 }}
  >
    <Card className="p-6 h-full relative overflow-hidden group hover:scale-[1.01] transition-transform duration-200">
      <div className={cn("absolute top-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center", bg)}>
        <Icon className={cn("w-5 h-5", color)} />
      </div>
      <p className="text-xs font-semibold text-slate uppercase tracking-widest mb-2">{label}</p>
      <p className="font-display text-3xl font-bold text-parchment">
        {prefix}
        {typeof value === "number"
          ? <CountUp end={value} duration={2} decimals={value % 1 !== 0 ? 1 : 0} />
          : value}
        {suffix}
      </p>
    </Card>
  </motion.div>
);

const SkeletonKPI = () => (
  <div className="bg-inkLight/30 border border-white/5 rounded-2xl p-6 h-28 animate-pulse">
    <div className="w-20 h-3 bg-white/10 rounded mb-4" />
    <div className="w-16 h-8 bg-white/10 rounded" />
  </div>
);

const AdminDashboard = () => {
  const [overview, setOverview] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  const fetchData = () => {
    setLoading(true);
    Promise.all([
      api.get("/analytics/overview"),
      api.get("/complaints")
    ]).then(([analyticsRes, complaintsRes]) => {
      setOverview(analyticsRes.data);
      setComplaints(complaintsRes.data);
    }).finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart2 },
    { id: "complaints", label: "Audit Log", icon: Activity },
  ];

  return (
    <div className="min-h-screen bg-ink flex justify-center pt-24 pb-12 px-6">
      <div className="w-full max-w-7xl flex gap-8">
        <Sidebar />

        <div className="flex-1 max-w-5xl">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-end justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                  <span className="text-xs text-slate uppercase tracking-widest font-medium">Live Analytics</span>
                </div>
                <h1 className="font-display text-4xl font-bold text-parchment">Platform Analytics</h1>
                <p className="text-slate mt-1">Live oversight of all campus operations.</p>
              </div>
              <button
                onClick={fetchData}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-slate hover:text-parchment hover:border-white/20 transition-all text-sm"
              >
                <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
                Refresh
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mt-6 bg-inkLight/30 border border-white/5 rounded-xl p-1 w-fit">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    activeTab === tab.id
                      ? "bg-white/10 text-parchment"
                      : "text-slate hover:text-parchment"
                  )}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </motion.div>

          {activeTab === "overview" && (
            <>
              {/* KPI Grid */}
              {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(i => <SkeletonKPI key={i} />)}
                </div>
              ) : !overview ? (
                <div className="text-center py-20">
                  <AlertTriangle className="w-12 h-12 text-danger mx-auto mb-3 opacity-50" />
                  <p className="text-danger">Failed to load analytics data.</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <KPICard index={0} label="Total Complaints" value={overview.totalComplaints} icon={Activity} />
                    <KPICard index={1} label="Pending" value={overview.pendingComplaints} icon={Clock} color="text-slate" bg="bg-white/5" />
                    <KPICard index={2} label="In Review" value={overview.inReviewComplaints} icon={TrendingUp} color="text-brass" bg="bg-brass/10" />
                    <KPICard index={3} label="Resolved" value={overview.resolvedComplaints} icon={CheckCircle2} color="text-success" bg="bg-success/10" />
                    <KPICard index={4} label="Avg Resolution" value={Number(overview.avgResolutionHours.toFixed(1))} suffix=" hrs" icon={Clock} color="text-blue-400" bg="bg-blue-500/10" />
                    <KPICard index={5} label="Avg Satisfaction" value={overview.avgRating ? `${overview.avgRating.toFixed(1)}/5` : "—"} icon={Star} color="text-yellow-400" bg="bg-yellow-500/10" />
                    <KPICard index={6} label="Lost Items (Open)" value={overview.lostFoundOpen} icon={Package} color="text-orange-400" bg="bg-orange-500/10" />
                    <KPICard index={7} label="Items Claimed" value={overview.lostFoundClaimed} icon={CheckCircle2} color="text-emerald-400" bg="bg-emerald-500/10" />
                  </div>

                  {/* Charts */}
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <Card className="p-6 h-full">
                        <div className="flex items-center justify-between mb-6">
                          <h3 className="font-display text-lg font-bold text-parchment">Complaints by Category</h3>
                          <span className="text-xs text-slate bg-white/5 px-2 py-1 rounded-full">Bar Chart</span>
                        </div>
                        <div className="h-[260px]">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={overview.byCategory} margin={{ left: -10 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                              <XAxis
                                dataKey="_id"
                                tick={{ fill: "#94A3B8", fontSize: 11 }}
                                axisLine={false}
                                tickLine={false}
                              />
                              <YAxis
                                allowDecimals={false}
                                tick={{ fill: "#94A3B8", fontSize: 11 }}
                                axisLine={false}
                                tickLine={false}
                              />
                              <Tooltip content={<CustomTooltip />} />
                              <Bar dataKey="count" fill="#D4A43A" radius={[6, 6, 0, 0]} maxBarSize={36}>
                                {overview.byCategory.map((_, i) => (
                                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                                ))}
                              </Bar>
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </Card>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <Card className="p-6 h-full">
                        <div className="flex items-center justify-between mb-6">
                          <h3 className="font-display text-lg font-bold text-parchment">Category Distribution</h3>
                          <span className="text-xs text-slate bg-white/5 px-2 py-1 rounded-full">Donut Chart</span>
                        </div>
                        <div className="h-[260px]">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={overview.byCategory}
                                dataKey="count"
                                nameKey="_id"
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                innerRadius={65}
                                paddingAngle={3}
                              >
                                {overview.byCategory.map((entry, i) => (
                                  <Cell key={entry._id} fill={CHART_COLORS[i % CHART_COLORS.length]} stroke="rgba(0,0,0,0)" />
                                ))}
                              </Pie>
                              <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                        {/* Legend */}
                        <div className="flex flex-wrap gap-2 mt-3">
                          {overview.byCategory.slice(0, 6).map((entry, i) => (
                            <div key={entry._id} className="flex items-center gap-1.5">
                              <div className="w-2 h-2 rounded-full" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                              <span className="text-[10px] text-slate">{entry._id} ({entry.count})</span>
                            </div>
                          ))}
                        </div>
                      </Card>
                    </motion.div>
                  </div>
                </>
              )}
            </>
          )}

          {activeTab === "complaints" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-2xl font-bold text-parchment">Master Audit Log</h2>
                <span className="text-xs text-slate bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                  {complaints.length} entries
                </span>
              </div>

              {loading ? (
                [1, 2, 3].map(i => (
                  <div key={i} className="bg-inkLight/30 border border-white/5 rounded-2xl p-6 animate-pulse h-36" />
                ))
              ) : complaints.length === 0 ? (
                <Card className="p-16 flex flex-col items-center justify-center text-center">
                  <Activity className="w-12 h-12 text-slate/30 mb-4" />
                  <p className="text-slate">No complaints logged in the system yet.</p>
                </Card>
              ) : (
                complaints.map((c, i) => <ComplaintCard key={c._id} complaint={c} index={i} />)
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
