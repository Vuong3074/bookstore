const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/usersController');

router.post('/register', registerUser); // Task 6
router.post('/login', loginUser); // Task 7

module.exports = router;