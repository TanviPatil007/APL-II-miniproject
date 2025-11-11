const express = require("express");
const Group = require("../models/Group");
const User = require("../models/User");

const router = express.Router();

/**
 * POST /api/groups/create
 * body: { name, description, creatorId }
 * Creates a group and adds creator as first member.
 */
router.post("/create", async (req, res) => {
  try {
    const { name, description, creatorId } = req.body;
    if (!name || !creatorId) {
      return res.status(400).json({ message: "name and creatorId are required" });
    }

    const creator = await User.findById(creatorId);
    if (!creator) return res.status(404).json({ message: "Creator user not found" });

    // Ensure unique name
    const exists = await Group.findOne({ name: name.trim() });
    if (exists) return res.status(409).json({ message: "Group name already exists" });

    const group = await Group.create({
      name: name.trim(),
      description: description || "",
      createdBy: creator._id,
      members: [creator._id],
      pendingRequests: []
    });

    res.status(201).json({ message: "Group created", group });
  } catch (err) {
    console.error("Create group error:", err);
    res.status(500).json({ message: "Server error creating group" });
  }
});

/**
 * GET /api/groups
 * optional query: ?userId=xxxxx  (to annotate membership status)
 */
router.get("/", async (req, res) => {
  try {
    const { userId } = req.query;

    const groups = await Group.find({})
      .populate("createdBy", "fullName email")
      .populate("members", "fullName email")
      .lean();

    if (!userId) {
      return res.json(groups);
    }

    // annotate with status for this user
    const annotated = groups.map(g => {
      const isMember = g.members.some(m => String(m._id) === String(userId));
      const pending = (g.pendingRequests || []).some(
        pr => String(pr.user) === String(userId) && pr.status === "pending"
      );
      return { ...g, _membership: isMember ? "member" : pending ? "pending" : "none" };
    });

    res.json(annotated);
  } catch (err) {
    console.error("List groups error:", err);
    res.status(500).json({ message: "Server error fetching groups" });
  }
});

module.exports = router;
