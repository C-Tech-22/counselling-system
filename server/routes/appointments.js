const express = require('express');
const Appointment = require('../models/Appointment');
const auth = require('../middleware/auth');


const {
  bookAppointment,
  getMyAppointments,
  updateStatus
} = require('../controllers/appointmentController');

const router = express.Router();

router.post('/', auth, bookAppointment);
router.get('/my-appointments', auth, getMyAppointments);
// router.post('/:id/status', auth, updateStatus);

module.exports = router;