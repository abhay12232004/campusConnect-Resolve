import { motion } from "framer-motion";
import { Clock, CheckCircle2, Activity, MapPin, User, Calendar, Image as ImageIcon } from "lucide-react";
import { Card } from "./ui/Card.jsx";
import { Badge } from "./ui/Badge.jsx";
import { cn } from "../lib/utils";

const StatusIcon = ({ status }) => {
  if (status === "Resolved") return <CheckCircle2 className="w-3.5 h-3.5 mr-1" />;
  if (status === "In Review") return <Activity className="w-3.5 h-3.5 mr-1" />;
  return <Clock className="w-3.5 h-3.5 mr-1" />;
};

const ComplaintCard = ({ complaint, actions, index = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.05 }}
  >
    <Card className="overflow-hidden group hover:border-brass/30 transition-all duration-300 bg-white/[0.02] hover:bg-white/[0.04]">
      {complaint.proofImage && (
        <div className="h-40 w-full overflow-hidden relative border-b border-white/5">
          <img src={complaint.proofImage} alt="Proof" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          <div className="absolute top-3 left-3 bg-ink/60 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10 flex items-center gap-1.5 text-xs text-parchment font-medium">
            <ImageIcon className="w-3 h-3 text-brass" />
            Proof Attached
          </div>
        </div>
      )}

      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4 flex-wrap sm:flex-nowrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="text-[10px] uppercase tracking-widest text-brass font-bold bg-brass/10 border border-brass/20 px-2 py-1 rounded-md">
                {complaint.category}
              </span>
              <Badge variant={complaint.status === "Resolved" ? "success" : complaint.status === "In Review" ? "warning" : "default"} className="shadow-sm">
                <StatusIcon status={complaint.status} />
                {complaint.status}
              </Badge>
            </div>
            <h3 className="font-display text-xl font-bold text-parchment group-hover:text-brass transition-colors leading-tight">
              {complaint.title}
            </h3>
          </div>
          <div className="text-right shrink-0">
            <div className="flex items-center justify-end text-xs text-slate font-medium bg-white/5 px-2.5 py-1.5 rounded-lg">
              <Calendar className="w-3.5 h-3.5 mr-1.5 text-slate" />
              {new Date(complaint.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
        
        <p className="text-slate text-sm leading-relaxed mb-6">
          {complaint.description}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-5 border-t border-white/5">
          {complaint.student?.name && (
            <div className="flex items-center text-xs text-slate">
              <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center mr-2">
                <User className="w-3 h-3 text-slate" />
              </div>
              <span className="text-parchment font-medium mr-1">{complaint.student.name}</span>
            </div>
          )}
          
          <div className="flex items-center text-xs text-slate">
            <div className="w-5 h-5 rounded-full bg-brass/10 flex items-center justify-center mr-2">
              <MapPin className="w-3 h-3 text-brass" />
            </div>
            {complaint.assignedTo?.name ? (
              <>
                Assigned to: <span className="text-parchment font-medium ml-1">{complaint.assignedTo.name} ({complaint.assignedTo.department})</span>
              </>
            ) : (
              <span className="text-parchment font-medium italic">Unassigned</span>
            )}
          </div>
        </div>

        {complaint.resolutionNote && (
          <div className="mt-5 bg-success/10 border border-success/20 rounded-xl p-4 shadow-[0_0_15px_rgba(16,185,129,0.05)]">
            <div className="flex items-center gap-2 mb-1.5">
              <CheckCircle2 className="w-4 h-4 text-success" />
              <span className="text-sm font-semibold text-success">Resolution Note</span>
            </div>
            <p className="text-sm text-parchment/90 ml-6 leading-relaxed">{complaint.resolutionNote}</p>
            {complaint.resolutionProof && (
              <a href={complaint.resolutionProof} target="_blank" rel="noopener noreferrer" className="ml-6 mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-success hover:text-success/80 underline decoration-success/30 underline-offset-4 transition-colors">
                <ImageIcon className="w-3.5 h-3.5" />
                View Resolution Proof
              </a>
            )}
          </div>
        )}

        {actions && (
          <div className="mt-6 pt-5 border-t border-white/5 flex gap-3 flex-wrap">
            {actions}
          </div>
        )}
      </div>
    </Card>
  </motion.div>
);

export default ComplaintCard;
