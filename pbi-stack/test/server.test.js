const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const { app } = require('..\\server');

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer(app);
    server.listen(0, () => {
      const { port } = server.address();
      resolve({ server, port });
    });
  });
}

async function fetchJson(method, url, body) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json;
  try { json = JSON.parse(text); } catch { json = text; }
  return { status: res.status, json };
}

test('GET /api/pbi/distinct requires params', async () => {
  const { server, port } = await startServer();
  try {
    const { status } = await fetchJson('GET', `http://localhost:${port}/api/pbi/distinct`);
    assert.equal(status, 400);
  } finally {
    server.close();
  }
});

test('POST /api/pbi/kpis requires params', async () => {
  const { server, port } = await startServer();
  try {
    const { status } = await fetchJson('POST', `http://localhost:${port}/api/pbi/kpis`, {});
    assert.equal(status, 400);
  } finally {
    server.close();
  }
});


