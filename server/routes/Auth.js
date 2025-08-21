const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { registerUser, loginUser } = require('../controllers/authController');


const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/counselors', async (req, res) => {
  const counselors = await User.find({ role: 'counselor' }, 'name _id');
  res.json(counselors);
});


module.exports = router;

