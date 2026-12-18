const mongoose = require("mongoose");
const Ticket = require("../models/Ticket");

const priorities = new Set(["low", "medium", "high"]);
const statuses = new Set(["open", "in-progress", "resolved"]);

function isAdmin(req) {
  return req.auth.role === "admin";
}

function validId(id) {
  return mongoose.isValidObjectId(id);
}

exports.createTicket = async (req, res, next) => {
  const { title, description, priority } = req.body || {};
  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim()
  ) {
    return res.status(400).json({ error: "Title and description are required" });
  }
  if (priority !== undefined && !priorities.has(priority)) {
    return res.status(400).json({ error: "Priority must be low, medium, or high" });
  }

  try {
    const ticket = await Ticket.create({
      title: title.trim(),
      description: description.trim(),
      ...(priority === undefined ? {} : { priority }),
      createdBy: req.auth.userId,
    });
    return res.status(201).json({ ticket });
  } catch (err) {
    return next(err);
  }
};

exports.listTickets = async (req, res, next) => {
  const { status } = req.query;
  if (status !== undefined && !statuses.has(status)) {
    return res.status(400).json({ error: "Invalid ticket status" });
  }

  const filter = {};
  if (status !== undefined) filter.status = status;
  if (!isAdmin(req)) filter.createdBy = req.auth.userId;

  try {
    const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
    return res.json({ tickets });
  } catch (err) {
    return next(err);
  }
};

exports.getTicket = async (req, res, next) => {
  if (!validId(req.params.id)) {
    return res.status(400).json({ error: "Invalid ticket id" });
  }

  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found" });
    }
    if (!isAdmin(req) && ticket.createdBy.toString() !== req.auth.userId) {
      return res.status(403).json({ error: "Access denied" });
    }
    return res.json({ ticket });
  } catch (err) {
    return next(err);
  }
};

exports.updateTicketStatus = async (req, res, next) => {
  if (!validId(req.params.id)) {
    return res.status(400).json({ error: "Invalid ticket id" });
  }
  if (!req.body || typeof req.body.status !== "string" || !statuses.has(req.body.status)) {
    return res.status(400).json({ error: "Status must be open, in-progress, or resolved" });
  }

  try {
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true },
    );
    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found" });
    }
    return res.json({ ticket });
  } catch (err) {
    return next(err);
  }
};
