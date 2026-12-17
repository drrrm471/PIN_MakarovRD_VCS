const assert = require('node:assert/strict');
const { test } = require('node:test');
const { once } = require('node:events');
const app = require('./index');

test('Express serves / and /health over HTTP', async () => {
  const server = app.listen(0, '127.0.0.1');
  try {
    await once(server, 'listening');
    const base = `http://127.0.0.1:${server.address().port}`;
    const home = await fetch(base);
    assert.equal(home.status, 200);
    assert.equal((await home.json()).message, 'Hello from GitLab Environments!');

    const health = await fetch(`${base}/health`);
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { status: 'healthy' });

    const version = await fetch(`${base}/version`);
    assert.equal(version.status, 200);
    assert.deepEqual(await version.json(), { version: process.env.APP_VERSION || require('./package.json').version });
  } finally {
    server.close();
    server.closeAllConnections();
  }
});
