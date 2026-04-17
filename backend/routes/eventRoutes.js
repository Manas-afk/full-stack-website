const express = require("express");
const auth = require("../middleware/auth");
const { createEvent, getEvents, joinEvent, deleteEvent } = require("../controllers/eventController");

const router = express.Router();

router.get("/", getEvents);
router.post("/", auth, createEvent);
router.post(":id/join", auth, joinEvent);
router.delete(":id", auth, deleteEvent);

module.exports = router;
