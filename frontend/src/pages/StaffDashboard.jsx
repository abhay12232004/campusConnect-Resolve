import { useEffect, useState } from "react";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2, AlertCircle, ArrowRight, Clock, Activity,
  Filter, Search, SlidersHorizontal, Users, TrendingUp, Inbox
} from "lucide-react";
import ComplaintCard from "../components/ComplaintCard.jsx";
import { Sidebar } from "../components/Sidebar.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Badge } from "../components/ui/Badge.jsx";
import { cn } from "../lib/utils.js";
import CountUp from "react-countup";

const nextStatus = { Pending: "In Review", "In Review": "Resolved" };

const SkeletonCard = () => (
  <div className="bg-inkLight/30 border border-white/5 rounded-2xl p-6 animate-pulse">
    <div className="flex gap-3 mb-4">
      <div className="w-16 h-5 bg-white/10 rounded-full" />
      <div className="w-20 h-5 bg-white/5 rounded-full" />
    </div>
    <div className="w-3/4 h-6 bg-white/10 rounded-lg mb-3" />
    <div className="w-full h-4 bg-white/5 rounded mb-2" />
    <div className="w-2/3 h-4 bg-white/5 rounded mb-6" />
    <div className="h-10 bg-white/5 rounded-xl" />
  </div>
);

const StaffDashboard = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [resolvingId, setResolvingId] = useState(null);
  const [note, setNote] = useState("");
  const [proof, setProof] = useState(null);
  const [filterStatus, setFilterStatus] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchComplaints = async () => {
    try {
      const { data } = await api.get("/complaints/assigned");
      setComplaints(data);
    } catch (error) {
      console.error("Failed to fetch complaints", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchComplaints(); }, []);

  const advance = async (id, status) => {
    try {
      if (status === "Resolved") {
        const formData = new FormData();
        formData.append("status", status);
        formData.append("note", note);
        if (proof) formData.append("resolutionProof", proof);
        await api.put(`/complaints/${id}/status`, formData, { headers: { "Content-Type": "multipart/form-data" } });
        setResolvingId(null);
        setNote("");
        setProof(null);
      } else {
        await api.put(`/complaints/${id}/status`, { status });
      }
      fetchComplaints();
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const counts = complaints.reduce((acc, c) => {
    acc[c.status] = (acc[c.status] || 0) + 1;
    return acc;
  }, { Pending: 0, "In Review": 0, Resolved: 0 });

  const filtered = complaints.filter((c) => {
    const matchesStatus = filterStatus ? c.status === filterStatus : true;
    const matchesSearch = searchQuery
      ? c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-ink flex justify-center pt-24 pb-12 px-6">
      <div className="w-full max-w-7xl flex gap-8">
        <Sidebar />

        <div className="flex-1 max-w-4xl">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                  <span className="text-xs text-slate uppercase tracking-widest font-medium">Active</span>
                </div>
                <h1 className="font-display text-4xl font-bold text-parchment capitalize">
                  {user.department} Desk
                </h1>
                <p className="text-slate mt-1">Manage complaints routed to your department.</p>
              </div>

              <div className="text-right">
                <p className="font-display text-3xl font-bold text-parchment">
                  <CountUp end={complaints.length} duration={1.5} />
                </p>
                <p className="text-xs text-slate uppercase tracking-wider">Total Assigned</p>
              </div>
            </div>

            {/* Stat Row */}
            {!loading && (
              <div className="grid grid-cols-3 gap-4 mt-6">
                {[
                  { label: "Pending", count: counts.Pending || 0, color: "text-slate", bg: "bg-white/5", border: "border-white/10" },
                  { label: "In Review", count: counts["In Review"] || 0, color: "text-brass", bg: "bg-brass/5", border: "border-brass/20" },
                  { label: "Resolved", count: counts.Resolved || 0, color: "text-success", bg: "bg-success/5", border: "border-success/20" },
                ].map((s) => (
                  <motion.button
                    key={s.label}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setFilterStatus(filterStatus === s.label ? "" : s.label)}
                    className={cn(
                      "rounded-xl p-4 border text-left transition-all duration-200",
                      s.bg, s.border,
                      filterStatus === s.label && "ring-2 ring-brass/30"
                    )}
                  >
                    <p className={cn("text-2xl font-display font-bold", s.color)}>{s.count}</p>
                    <p className="text-xs text-slate mt-1 uppercase tracking-wider">{s.label}</p>
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Search + Filter Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 mb-6 flex-wrap"
          >
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search complaints..."
                className="w-full bg-inkLight/40 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-parchment placeholder:text-slate/50 focus:outline-none focus:border-brass focus:ring-1 focus:ring-brass/30 transition-all"
              />
            </div>

            {filterStatus && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFilterStatus("")}
                className="flex items-center gap-2"
              >
                <span className="text-xs">{filterStatus}</span>
                <span className="text-slate">×</span>
              </Button>
            )}

            <div className="flex items-center gap-1 text-xs text-slate ml-auto">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{filtered.length} showing</span>
            </div>
          </motion.div>

          {/* Content */}
          <div className="space-y-5">
            {loading ? (
              [1, 2, 3].map(i => <SkeletonCard key={i} />)
            ) : filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-24 text-center"
              >
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-3xl bg-success/10 border border-success/20 flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-success" />
                  </div>
                </div>
                <h3 className="font-display text-2xl font-bold text-parchment mb-2">All Caught Up!</h3>
                <p className="text-slate max-w-md leading-relaxed">
                  {searchQuery || filterStatus
                    ? "No complaints match your current filters."
                    : "No pending complaints assigned to your department. Great work!"}
                </p>
              </motion.div>
            ) : (
              <AnimatePresence mode="popLayout">
                {filtered.map((c, index) => (
                  <ComplaintCard
                    key={c._id}
                    complaint={c}
                    index={index}
                    actions={
                      c.status !== "Resolved" ? (
                        resolvingId === c._id ? (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="w-full bg-inkLight/50 border border-white/10 rounded-xl p-5 overflow-hidden"
                          >
                            <p className="text-xs font-semibold text-slate uppercase tracking-wider mb-2">Resolution Note</p>
                            <textarea
                              value={note}
                              onChange={(e) => setNote(e.target.value)}
                              placeholder="Detail the actions taken to resolve this issue..."
                              className="w-full bg-ink/60 border border-white/10 rounded-lg px-3 py-2 text-sm text-parchment focus:border-brass focus:ring-1 focus:ring-brass/30 transition-all mb-4 outline-none resize-none"
                              rows={3}
                            />

                            <p className="text-xs font-semibold text-slate uppercase tracking-wider mb-2">Proof of Resolution (Optional)</p>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => setProof(e.target.files[0])}
                              className="block w-full text-sm text-slate file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brass/10 file:text-brass hover:file:bg-brass/20 mb-5 transition-colors cursor-pointer"
                            />

                            <div className="flex gap-3">
                              <Button onClick={() => setResolvingId(null)} variant="outline" className="flex-1">
                                Cancel
                              </Button>
                              <Button
                                onClick={() => advance(c._id, "Resolved")}
                                className="flex-1 bg-success hover:bg-success/90 text-white border-transparent"
                              >
                                <CheckCircle2 className="w-4 h-4 mr-2" />
                                Confirm Resolution
                              </Button>
                            </div>
                          </motion.div>
                        ) : (
                          <Button
                            onClick={() =>
                              nextStatus[c.status] === "Resolved"
                                ? setResolvingId(c._id)
                                : advance(c._id, nextStatus[c.status])
                            }
                            variant={nextStatus[c.status] === "Resolved" ? "default" : "outline"}
                          >
                            Mark as {nextStatus[c.status]}
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        )
                      ) : null
                    }
                  />
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
