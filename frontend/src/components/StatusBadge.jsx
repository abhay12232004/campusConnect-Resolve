// ============================================================
// components/StatusBadge.jsx
// Tiny reusable pill that colors itself based on a complaint's
// status string. Used in ComplaintCard, dashboards, detail pages
// — anywhere a status needs to be shown consistently.
// ============================================================
const styles = {
  Pending: "bg-warn/15 text-warn border-warn/30",
  "In Review": "bg-brass/15 text-brass border-brass/40",
  Resolved: "bg-success/15 text-success border-success/30",
  Open: "bg-warn/15 text-warn border-warn/30",
  Claimed: "bg-success/15 text-success border-success/30",
};

const StatusBadge = ({ status }) => (
  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${styles[status] || "bg-slate/15 text-slate border-slate/30"}`}>
    {status}
  </span>
);

export default StatusBadge;
