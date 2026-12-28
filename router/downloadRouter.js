const express = require('express');
const router = express.Router();

const downloadController = require('../controller/downloadController');
const authenticateUser = require('../middleware/authMiddleware');

router.get('/', authenticateUser, downloadController.downloadExpenses);

router.get('/history', authenticateUser, downloadController.getDownloadHistory);

module.exports = router;