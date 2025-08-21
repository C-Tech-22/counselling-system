const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  counselor: { type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },

  date: { type: Date, 
    required: true 
  },

  time: { type: String, 
  required: true 
  
  },
  status: { type: String, 
    enum: ['pending', 'approved', 'rejected', 'completed'], 
    default: 'pending' },
  reason: { type: String }
}, 
{ 
  timestamps: true 
});

module.exports = mongoose.model('Appointment', appointmentSchema);
