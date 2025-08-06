const Session = require('../models/Session');
const { v4: uuidv4 } = require('uuid');

async function startSession(ip, userAgent, io) {
    const session = new Session({
        sessionID: uuidv4(),
        ipAddress: ip,
        userAgent,
        status: 'active'
    });
    await session.save();
    console.log("Session saved:", session);  // DEBUG
    if (io) io.emit('sessionCreated', session);
    return session;
}

async function endSession(sessionID, io) {
    const session = await Session.findOneAndUpdate(
        { sessionID },
        { status: 'inactive', disconnectedAt: new Date() },
        { new: true }
    );
    if (session && io) io.emit('sessionEnded', session);
    return session;
}

async function getActiveSessions() {
    return await Session.find({ status: 'active' }).sort({ createdAt: -1 });
}

module.exports = { startSession, endSession, getActiveSessions };
