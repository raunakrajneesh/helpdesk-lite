const express = require("express");
const authenticateToken = require("../middleware/auth");
const ticketController = require("../controllers/ticketController");

const router = express.Router();

router.use(authenticateToken);
router.post("/", ticketController.createTicket);
router.get("/", ticketController.listTickets);
router.get("/:id", ticketController.getTicket);
router.patch("/:id/status", (req, res, next) => {
  if (req.auth.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }
  return ticketController.updateTicketStatus(req, res, next);
});

module.exports = router;
