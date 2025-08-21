const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  updateUserRole,
  getAllAppointments,
} = require("../controllers/adminController");
const auth = require("../middleware/auth");

router.get("/users", auth, getAllUsers);
router.put("/users/:id/role", auth, updateUserRole);
router.get("/appointments", auth, getAllAppointments);

module.exports = router;
