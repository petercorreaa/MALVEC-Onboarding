// Vercel serverless function: receives a form submission from the browser and
// forwards it to the Google Apps Script web app in SHEETS_WEBHOOK_URL.
// Always answers 200 so the browser never shows an error.

const ALLOWED_FORMS = ['icp', 'fundamentos', 'onboarding'];
const MAX_BODY_BYTES = 50 * 1024;
const MAX_ANSWER_CHARS = 5000;
const MAX_FIELD_CHARS = 300;
const MAX_QUESTIONS = 200;
const FORWARD_TIMEOUT_MS = 8000;

function str(value, max) {
  if (value === undefined || value === null) return '';
  return String(value).slice(0, max);
}

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('too_large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

// Vercel may have already parsed the body; otherwise read the stream.
async function getBody(req) {
  const declared = Number(req.headers['content-length'] || 0);
  if (declared > MAX_BODY_BYTES) throw new Error('too_large');

  let raw;
  if (req.body !== undefined) {
    raw = typeof req.body === 'string' ? req.body
      : Buffer.isBuffer(req.body) ? req.body.toString('utf8')
      : JSON.stringify(req.body);
  } else {
    raw = await readRawBody(req);
  }
  if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) throw new Error('too_large');
  return JSON.parse(raw);
}

function sanitize(body) {
  if (!body || typeof body !== 'object') return null;
  if (!ALLOWED_FORMS.includes(body.formulario)) return null;

  const respuestas = {};
  const src = body.respuestas && typeof body.respuestas === 'object' ? body.respuestas : {};
  Object.keys(src)
    .filter((k) => /^q\d{1,3}$/.test(k))
    .slice(0, MAX_QUESTIONS)
    .forEach((k) => { respuestas[k] = str(src[k], MAX_ANSWER_CHARS); });

  const fecha = new Date(body.fecha);
  return {
    formulario: body.formulario,
    cliente: str(body.cliente, MAX_FIELD_CHARS),
    nombre: str(body.nombre, MAX_FIELD_CHARS),
    email: str(body.email, MAX_FIELD_CHARS),
    fecha: isNaN(fecha.getTime()) ? new Date().toISOString() : fecha.toISOString(),
    respuestas,
  };
}

module.exports = async function handler(req, res) {
  const done = (result) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(result));
  };

  if (req.method !== 'POST') return done({ ok: false });

  let payload;
  try {
    payload = sanitize(await getBody(req));
  } catch (err) {
    return done({ ok: false });
  }
  if (!payload) return done({ ok: false });

  const url = process.env.SHEETS_WEBHOOK_URL;
  if (!url) {
    console.warn('[sheets] SHEETS_WEBHOOK_URL is not set; submission not forwarded');
    return done({ ok: false });
  }

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal: AbortSignal.timeout(FORWARD_TIMEOUT_MS),
    });
    if (!response.ok) console.warn('[sheets] webhook responded', response.status);
    return done({ ok: response.ok });
  } catch (err) {
    console.warn('[sheets] forward failed:', err.message);
    return done({ ok: false });
  }
};
