const { startSession, endSession, getActiveSessions } = require('../services/sessionService');

async function createSession(req, res) {
    const ip = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent') || 'Unknown';
    const io = req.app.get('io');
    const session = await startSession(ip, userAgent, io);
    res.json(session);
}

async function closeSession(req, res) {
    const { sessionId } = req.params;
    const io = req.app.get('io');
    const session = await endSession(sessionId, io);
    if (!session) return res.status(404).json({ error: 'Session not found' });
    res.json(session);
}

async function listSessions(req, res) {
    const sessions = await getActiveSessions();
    res.json(sessions);
}

module.exports = { createSession, closeSession, listSessions };
