require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { ConfidentialClientApplication } = require('@azure/msal-node');
const {
  buildKpiRowDax,
  buildDistinctValuesDax,
} = require('./dax-helpers');

const {
  PORT = 3000,
  CORS_ORIGIN = '*',
  TENANT_ID,
  CLIENT_ID,
  CLIENT_SECRET,
  WORKSPACE_ID,
  DEFAULT_DATASET_ID,
  PBI_RESOURCE = 'https://analysis.windows.net/powerbi/api',
  PBI_API = 'https://api.powerbi.com',
} = process.env;

const ENV_READY = Boolean(TENANT_ID && CLIENT_ID && CLIENT_SECRET && WORKSPACE_ID);
if (!ENV_READY) {
  console.warn('⚠️ Missing required env vars. The API will run but PBI calls will fail until configured.');
}

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(cors({ origin: CORS_ORIGIN, credentials: false }));

const cca = ENV_READY ? new ConfidentialClientApplication({
  auth: {
    clientId: CLIENT_ID,
    authority: `https://login.microsoftonline.com/${TENANT_ID}`,
    clientSecret: CLIENT_SECRET,
  },
}) : null;

let cachedToken = { accessToken: null, exp: 0 };
async function getAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken.accessToken && cachedToken.exp - 60 > now) return cachedToken.accessToken;
  if (!ENV_READY || !cca) throw new Error('Power BI auth not configured');
  const token = await cca.acquireTokenByClientCredential({ scopes: [`${PBI_RESOURCE}/.default`] });
  if (!token?.accessToken) throw new Error('No access token from MSAL');
  cachedToken = {
    accessToken: token.accessToken,
    exp: token.expiresOn ? Math.floor(token.expiresOn.getTime() / 1000) : now + 300,
  };
  return cachedToken.accessToken;
}

async function executeDax(datasetId, dax) {
  if (!ENV_READY) throw new Error('Power BI environment not configured');
  const accessToken = await getAccessToken();
  const url = `${PBI_API}/v1.0/myorg/groups/${WORKSPACE_ID}/datasets/${datasetId}/executeQueries`;
  const body = { queries: [{ query: dax }], serializerSettings: { includeNulls: true } };

  const res = await axios.post(url, body, {
    headers: { Authorization: `Bearer ${accessToken}` },
    timeout: 30000,
  });

  const results = res.data?.results || [];
  if (!results.length) return [];
  const tables = results[0]?.tables || [];
  if (!tables.length) return [];
  const t0 = tables[0];
  if (t0?.error) {
    const err = new Error('Power BI table error');
    err.response = { data: t0.error };
    throw err;
  }
  return t0.rows || [];
}

app.post('/api/pbi/kpis', async (req, res) => {
  try {
    const datasetId = req.body?.datasetId || DEFAULT_DATASET_ID;
    const measures = req.body?.measures || {};
    const filters = req.body?.filters || {};
    if (!datasetId || !Object.keys(measures).length) {
      return res.status(400).json({ error: 'datasetId and measures are required' });
    }
    const dax = buildKpiRowDax(measures, filters);
    const rows = await executeDax(datasetId, dax);
    const obj = rows[0] || {};
    return res.json(obj);
  } catch (err) {
    console.error('/api/pbi/kpis failed:', err?.response?.data || err.message);
    return res.status(502).json({ error: 'kpis failed', detail: err?.response?.data || err.message });
  }
});

app.get('/api/pbi/distinct', async (req, res) => {
  try {
    const datasetId = req.query.datasetId || DEFAULT_DATASET_ID;
    const dim = req.query.dim;
    const search = req.query.search;
    if (!datasetId || !dim) {
      return res.status(400).json({ error: 'datasetId and dim are required' });
    }
    const dax = buildDistinctValuesDax(dim, search);
    const rows = await executeDax(datasetId, dax);
    const key = Object.keys(rows[0] || {})[0];
    const values = rows.map(r => r[key]).filter(v => v !== null && v !== undefined);
    return res.json(values);
  } catch (err) {
    console.error('/api/pbi/distinct failed:', err?.response?.data || err.message);
    return res.status(502).json({ error: 'distinct failed', detail: err?.response?.data || err.message });
  }
});

app.post('/api/pbi/executeQueries', async (req, res) => {
  try {
    const datasetId = req.body?.datasetId || DEFAULT_DATASET_ID;
    const query = req.body?.query;
    if (!datasetId || !query) {
      return res.status(400).json({ error: 'datasetId and query are required' });
    }
    const rows = await executeDax(datasetId, query);
    return res.json(rows);
  } catch (err) {
    console.error('/api/pbi/executeQueries failed:', err?.response?.data || err.message);
    return res.status(502).json({ error: 'executeQueries failed', detail: err?.response?.data || err.message });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`✅ Backend running on http://localhost:${PORT}`);
  });
}

module.exports = { app };


