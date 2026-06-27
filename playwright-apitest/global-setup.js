const config = require('./playwright.config.js');

module.exports = async function globalSetup() {
    const cfg = config.use || {};

    const v_ApplicationID = parseInt(cfg.applicationID, 10);
    const v_baseUrl       = cfg.baseUrl;
    const v_apiEndPoint   = cfg.apiEndPoint;
    const v_sessionID     = cfg.sessionID;

    process.env.SESSION_ID = v_sessionID;
    process.env.APPLICATION_ID = v_ApplicationID;
    console.log('Global setup: SESSION_ID set to', v_sessionID);
};
