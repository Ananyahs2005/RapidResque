// Simple shim so `node server.js` works the same as `node server/index.js`
try {
  require('./index.js');
} catch (err) {
  console.error('Failed to start server from server/index.js:', err && err.message ? err.message : err);
  process.exit(1);
}
