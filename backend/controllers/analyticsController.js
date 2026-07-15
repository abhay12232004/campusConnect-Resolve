// ============================================================
// controllers/analyticsController.js
// Aggregates data for the Admin Analytics dashboard.
// Uses MongoDB's aggregation pipeline to compute counts and
// averages directly in the database (faster than pulling all
// documents into Node and looping over them).
// ============================================================
import Complaint from "../models/Complaint.js";
import LostItem from "../models/LostItem.js";

// @route GET /api/analytics/overview
// @access Private (admin)
export const getOverview = async (req, res, next) => {
  try {
    const totalComplaints = await Complaint.countDocuments();
    const resolvedComplaints = await Complaint.countDocuments({ status: "Resolved" });
    const pendingComplaints = await Complaint.countDocuments({ status: "Pending" });
    const inReviewComplaints = await Complaint.countDocuments({ status: "In Review" });

    // Complaints grouped by category -> how common each type of issue is
    const byCategory = await Complaint.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // Average resolution time in hours, only for resolved complaints
    const resolutionTimes = await Complaint.aggregate([
      { $match: { status: "Resolved" } },
      {
        $project: {
          hoursToResolve: {
            $divide: [{ $subtract: ["$updatedAt", "$createdAt"] }, 1000 * 60 * 60],
          },
        },
      },
      { $group: { _id: null, avgHours: { $avg: "$hoursToResolve" } } },
    ]);

    // Average student satisfaction rating
    const ratingAgg = await Complaint.aggregate([
      { $match: { rating: { $ne: null } } },
      { $group: { _id: null, avgRating: { $avg: "$rating" } } },
    ]);

    const lostFoundOpen = await LostItem.countDocuments({ status: "Open" });
    const lostFoundClaimed = await LostItem.countDocuments({ status: "Claimed" });

    res.json({
      totalComplaints,
      resolvedComplaints,
      pendingComplaints,
      inReviewComplaints,
      byCategory,
      avgResolutionHours: resolutionTimes[0]?.avgHours || 0,
      avgRating: ratingAgg[0]?.avgRating || 0,
      lostFoundOpen,
      lostFoundClaimed,
    });
  } catch (error) {
    next(error);
  }
};
