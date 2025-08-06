const express = require('express');
const router = express.Router();
const { createSession, closeSession, listSessions } = require('../controllers/sessionController');

router.post('/sessions', createSession);        // Start a session
router.delete('/sessions/:sessionId', closeSession); // End a session
router.get('/sessions', listSessions);          // Get all active sessions

module.exports = router;
