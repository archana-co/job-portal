const express = require('express');
const {
    getUsers,
    toggleBlockUser,
    deleteJobAdmin,
    getAnalytics
} = require('../controllers/adminController');

const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// All admin routes must be protected and restricted to Admin role
router.use(protect);
router.use(authorize('Admin'));

router.get('/users', getUsers);
router.put('/users/:id/block', toggleBlockUser);
router.delete('/jobs/:id', deleteJobAdmin);
router.get('/analytics', getAnalytics);

module.exports = router;
