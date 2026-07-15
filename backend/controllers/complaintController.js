// ============================================================
// controllers/complaintController.js
// Core grievance workflow:
//  1. createComplaint  - student submits a complaint, gets auto
//                         routed to a staff member of that category
//  2. getMyComplaints  - student sees their own complaints
//  3. getAssignedComplaints - staff sees complaints routed to them
//  4. getAllComplaints - admin sees everything (for analytics/oversight)
//  5. updateStatus     - staff moves Pending -> In Review -> Resolved
//  6. addFeedback      - student rates/reviews after resolution
// ============================================================
import Complaint from "../models/Complaint.js";
import User from "../models/User.js";
import { sendNotification } from "../config/socket.js";

// Picks a staff member whose department matches the complaint category.
// If multiple staff exist for a department, pick the one with fewest
// currently-open complaints (simple load-balancing).
const findStaffForCategory = async (category) => {
  const staffInDept = await User.find({ role: "staff", department: category });
  if (staffInDept.length === 0) return null;

  const loadCounts = await Promise.all(
    staffInDept.map(async (staff) => {
      const openCount = await Complaint.countDocuments({
        assignedTo: staff._id,
        status: { $ne: "Resolved" },
      });
      return { staff, openCount };
    })
  );

  loadCounts.sort((a, b) => a.openCount - b.openCount);
  return loadCounts[0].staff;
};

// @route POST /api/complaints
// @access Private (student)
export const createComplaint = async (req, res, next) => {
  try {
    const { title, description, category } = req.body;
    const assignedStaff = await findStaffForCategory(category);

    const complaint = await Complaint.create({
      student: req.user._id,
      title,
      description,
      category,
      assignedTo: assignedStaff ? assignedStaff._id : null,
      proofImage: req.file ? `/uploads/${req.file.filename}` : null,
      timeline: [{ status: "Pending", note: "Complaint submitted" }],
    });

    if (assignedStaff) {
      sendNotification(assignedStaff._id, {
        type: "NEW_COMPLAINT",
        message: `New ${category} complaint assigned to you: "${title}"`,
        complaintId: complaint._id,
      });
    }

    res.status(201).json(complaint);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/complaints/mine
// @access Private (student)
export const getMyComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.find({ student: req.user._id })
      .populate("assignedTo", "name department")
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/complaints/assigned
// @access Private (staff)
export const getAssignedComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.find({ assignedTo: req.user._id })
      .populate("student", "name email registrationNo")
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/complaints
// @access Private (admin)
export const getAllComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.find({})
      .populate("student", "name email")
      .populate("assignedTo", "name department")
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/complaints/:id/status
// @access Private (staff, admin)
export const updateStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) return res.status(404).json({ message: "Complaint not found" });

    complaint.status = status;
    if (status === "Resolved") {
      complaint.resolutionNote = note || complaint.resolutionNote;
      complaint.resolutionProof = req.file ? `/uploads/${req.file.filename}` : complaint.resolutionProof;
    }
    complaint.timeline.push({ status, note: note || "" });
    await complaint.save();

    sendNotification(complaint.student, {
      type: "STATUS_UPDATE",
      message: `Your complaint "${complaint.title}" is now: ${status}`,
      complaintId: complaint._id,
    });

    res.json(complaint);
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/complaints/:id/feedback
// @access Private (student, owner only)
export const addFeedback = async (req, res, next) => {
  try {
    const { rating, feedback } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    if (complaint.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only review your own complaints" });
    }
    if (complaint.status !== "Resolved") {
      return res.status(400).json({ message: "Can only review a resolved complaint" });
    }

    complaint.rating = rating;
    complaint.feedback = feedback;
    await complaint.save();
    res.json(complaint);
  } catch (error) {
    next(error);
  }
};
