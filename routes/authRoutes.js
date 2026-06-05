const express = require('express');
const {
    register,
    login,
    refreshToken,
    getMe,
    uploadResume
} = require('../controllers/authController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refreshToken);
router.get('/me', protect, getMe);
router.post('/resume', protect, authorize('Job Seeker'), upload.single('resume'), uploadResume);

module.exports = router;
