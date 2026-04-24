const express = require('express');
const router = express.Router();
const { handleBfhlPost } = require('../controllers/bfhlController');

router.post('/bfhl', handleBfhlPost);

module.exports = router;
