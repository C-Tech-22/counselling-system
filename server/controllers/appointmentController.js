const Appointment = require("../models/Appointment");

// Book an appointment
exports.bookAppointment = async (req, res) => {
  const { counselor, date, time, reason, } = req.body;
  try {
    const appointment = new Appointment({
      student: req.user.id,
      counselor,
      date,
      time,
      reason,
    
    });
    await appointment.save();
    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get student's or counselor's appointments
exports.getMyAppointments = async (req, res) => {
  try {
    const filter =
      req.user.role === "counselor"
        ? { counselor: req.user.id }
        : { student: req.user.id };

    const appointments = await Appointment.find(filter)
      .populate("student", "name email")
      .populate("counselor", "name email");
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Counselor updates status
exports.updateStatus = async (req, res) => {
  const { status } = req.body;
  try {
    const appointment = await Appointment.findById( req.params.id);
    console.log('Updating appointment ID:', req.params.id);

    if (!appointment)
      return res.status(404).json({ message: "Appointment not found" });

    if (appointment.counselor.toString() !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    appointment.status = status;
    await appointment.save();
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// const Appointment = require('../models/Appointment');

// // Book an appointment
// exports.bookAppointment = async (req, res) => {
//   const { counselor, date, time, reason } = req.body;
//   try {
//     const appointment = new Appointment({
//       student: req.user.id,
//       counselor,
//       date,
//       time,
//       reason
//     });
//     await appointment.save();
//     res.status(201).json(appointment);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // Get student's or counselor's appointments
// exports.getMyAppointments = async (req, res) => {
//   try {
//     const filter = req.user.role === 'counselor'
//       ? { counselor: req.user.id }
//       : { student: req.user.id };

//     const appointments = await Appointment.find(filter)
//       .populate('student', 'name email')
//       .populate('counselor', 'name email');
//     res.json(appointments);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // Counselor updates status
// exports.updateStatus = async (req, res) => {
//   const { status } = req.body;
//   try {
//     const appointment = await Appointment.findById(req.params.id);
//     if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

//     if (appointment.counselor.toString() !== req.user.id) {
//       return res.status(403).json({ message: 'Access denied' });
//     }

//     appointment.status = status;
//     await appointment.save();
//     res.json(appointment);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
