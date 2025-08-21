const User = require('../models/User');
const Appointment = require('../models/Appointment');

exports.getAllUsers = async (req, res) => {
   console.log("Admin route hit: user");
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });
  const users = await User.find({}, 'name email role');
  res.json(users);
};

// update users rele
exports.updateUserRole = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });
  const { role } = req.body;
  await User.findByIdAndUpdate(req.params.id, { role });
  res.json({ message: 'Role updated' });
};

exports.getAllAppointments = async (req, res) => {
   console.log("Admin route hit: getAllAppointments");
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });
  const appointments = await Appointment.find()
    .populate('student', 'name')
    .populate('counselor', 'name');
  res.json(appointments);
};
