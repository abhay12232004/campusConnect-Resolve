// ============================================================
// pages/MyComplaints.jsx - Premium redesign with full theming,
// status filtering, skeleton loading, feedback star UI
// ============================================================
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import api from "../api/axios.js";
import ComplaintCard from "../components/ComplaintCard.jsx";
import { Sidebar } from "../components/Sidebar.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Badge } from "../components/ui/Badge.jsx";
import { Card } from "../components/ui/Card.jsx";
import { cn } from "../lib/utils.js";
import {
  PlusCircle, FileText, Filter, Star, MessageSquare,
  AlertCircle, PackageSearch, SlidersHorizontal
} from "lucide-react";

const StatusFilter = ({ active, onChange }) => {
  const filters = [
    { id: "", label: "All", count: null },
    { id: "Pending", label: "Pending" },
    { id: "In Review", label: "In Review" },
    { id: "Resolved", label: "Resolved" },
  ];

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {filters.map((f) => (
        <button
          key={f.id}
          onClick={() => onChange(f.id)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
            active === f.id
              ? "bg-white/10 text-parchment shadow-inner"
              : "text-slate hover:text-parchment hover:bg-white/5"
          )}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
};

const SkeletonCard = () => (
  <div className="bg-inkLight/30 border border-white/5 rounded-2xl p-6 animate-pulse">
    <div className="flex gap-4 mb-4">
      <div className="w-20 h-5 bg-white/10 rounded-full" />
      <div className="w-16 h-5 bg-white/5 rounded-full" />
    </div>
    <div className="w-3/4 h-6 bg-white/10 rounded-lg mb-3" />
    <div className="w-full h-4 bg-white/5 rounded mb-2" />
    <div className="w-2/3 h-4 bg-white/5 rounded" />
    <div className="flex gap-4 mt-6 pt-4 border-t border-white/5">
      <div className="w-24 h-3 bg-white/5 rounded" />
      <div className="w-32 h-3 bg-white/5 rounded" />
    </div>
  </div>
);

// Local feedback component - styled premium
const FeedbackForm = ({ onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (rating === 0) return;
    onSubmit(rating, feedback);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-3 py-2"
      >
        <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
          <Star className="w-4 h-4 text-success" />
        </div>
        <span className="text-sm text-success font-medium">Thank you for your feedback!</span>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full bg-inkLight/50 border border-white/10 rounded-xl p-5"
    >
      <div className="flex items-center gap-2 mb-3">
        <MessageSquare className="w-4 h-4 text-brass" />
        <p className="text-sm font-semibold text-parchment">Rate this resolution</p>
      </div>

      <div className="flex gap-1 mb-4">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setRating(n)}
            onMouseEnter={() => setHoveredRating(n)}
            onMouseLeave={() => setHoveredRating(0)}
            className="transition-transform hover:scale-110"
          >
            <Star
              className={cn(
                "w-7 h-7 transition-colors",
                n <= (hoveredRating || rating)
                  ? "text-brass fill-brass"
                  : "text-white/20"
              )}
            />
          </button>
        ))}
        {rating > 0 && (
          <span className="ml-2 text-sm text-slate self-center">
            {["", "Poor", "Fair", "Good", "Great", "Excellent"][rating]}
          </span>
        )}
      </div>

      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Share what went well or what could improve..."
        rows={2}
        className="w-full bg-ink/60 border border-white/10 rounded-lg px-3 py-2 text-sm text-parchment placeholder:text-slate/50 focus:border-brass focus:ring-1 focus:ring-brass/30 outline-none transition-all resize-none mb-3"
      />

      <Button
        onClick={handleSubmit}
        disabled={rating === 0}
        size="sm"
        className="w-full"
      >
        Submit Feedback
      </Button>
    </motion.div>
  );
};

const EmptyState = ({ filter }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="flex flex-col items-center justify-center py-24 text-center"
  >
    <div className="relative mb-6">
      <div className="w-24 h-24 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center">
        <PackageSearch className="w-12 h-12 text-slate/50" />
      </div>
      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brass/20 border border-brass/30 flex items-center justify-center">
        <AlertCircle className="w-4 h-4 text-brass" />
      </div>
    </div>
    <h3 className="font-display text-2xl font-bold text-parchment mb-2">
      {filter ? `No ${filter} complaints` : "No complaints yet"}
    </h3>
    <p className="text-slate max-w-sm mb-8 leading-relaxed">
      {filter
        ? `You don't have any complaints with ${filter} status.`
        : "You haven't raised any complaints yet. When you do, they'll appear here."}
    </p>
    <Link to="/student/new">
      <Button>
        <PlusCircle className="w-4 h-4 mr-2" />
        Raise a Complaint
      </Button>
    </Link>
  </motion.div>
);

const MyComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");

  const fetchComplaints = async () => {
    const { data } = await api.get("/complaints/mine");
    setComplaints(data);
    setLoading(false);
  };

  useEffect(() => { fetchComplaints(); }, []);

  const submitFeedback = async (id, rating, feedback) => {
    await api.put(`/complaints/${id}/feedback`, { rating, feedback });
    fetchComplaints();
  };

  const filtered = statusFilter
    ? complaints.filter((c) => c.status === statusFilter)
    : complaints;

  const counts = complaints.reduce((acc, c) => {
    acc[c.status] = (acc[c.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-ink flex justify-center pt-24 pb-12 px-6">
      <div className="w-full max-w-7xl flex gap-8">
        <Sidebar />

        <div className="flex-1 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-end justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-10 h-10 rounded-xl bg-brass/10 border border-brass/20 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-brass" />
                  </div>
                  <h1 className="font-display text-3xl font-bold text-parchment">My Complaints</h1>
                </div>
                <p className="text-slate text-sm ml-[52px]">
                  {complaints.length} total · {counts.Resolved || 0} resolved
                </p>
              </div>
              <Link to="/student/new">
                <Button>
                  <PlusCircle className="w-4 h-4 mr-2" />
                  New Complaint
                </Button>
              </Link>
            </div>

            {/* Stats Row */}
            {!loading && complaints.length > 0 && (
              <div className="grid grid-cols-3 gap-4 mt-6">
                {[
                  { label: "Pending", count: counts.Pending || 0, color: "text-slate", bg: "bg-white/5" },
                  { label: "In Review", count: counts["In Review"] || 0, color: "text-brass", bg: "bg-brass/10" },
                  { label: "Resolved", count: counts.Resolved || 0, color: "text-success", bg: "bg-success/10" },
                ].map((s) => (
                  <div key={s.label} className={cn("rounded-xl p-4 border border-white/5", s.bg)}>
                    <p className={cn("text-2xl font-display font-bold", s.color)}>{s.count}</p>
                    <p className="text-xs text-slate mt-1 uppercase tracking-wider">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Filter Bar */}
          {!loading && complaints.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-between mb-6 flex-wrap gap-3"
            >
              <StatusFilter active={statusFilter} onChange={setStatusFilter} />
              <div className="flex items-center gap-1 text-xs text-slate">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{filtered.length} showing</span>
              </div>
            </motion.div>
          )}

          {/* Content */}
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState filter={statusFilter} />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="space-y-4"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((c, i) => (
                  <motion.div
                    key={c._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <ComplaintCard
                      complaint={c}
                      index={i}
                      actions={
                        c.status === "Resolved" && !c.rating ? (
                          <FeedbackForm
                            onSubmit={(rating, feedback) => submitFeedback(c._id, rating, feedback)}
                          />
                        ) : c.rating ? (
                          <div className="flex items-center gap-2">
                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map((n) => (
                                <Star
                                  key={n}
                                  className={cn("w-4 h-4", n <= c.rating ? "text-brass fill-brass" : "text-white/20")}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-slate">You rated this {c.rating}/5</span>
                          </div>
                        ) : null
                      }
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyComplaints;
