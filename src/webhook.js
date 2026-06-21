/**
 * Webhook handler — verifikasi & terima pesan dari Meta WhatsApp Cloud API.
 */
const { processMessage } = require('../chatbot');

// GET — Verifikasi webhook oleh Meta
function handleWebhookGet(req, res) {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  const expectedToken = process.env.WEBHOOK_VERIFY_TOKEN;

  if (mode === 'subscribe' && token === expectedToken) {
    console.log('[WEBHOOK] Verification successful');
    return res.status(200).send(challenge);
  }

  console.warn('[WEBHOOK] Verification failed', { mode, token });
  res.sendStatus(403);
}

// POST — Terima pesan masuk dari Meta
async function handleWebhookPost(req, res) {
  const body = req.body;

  // Meta kirim challenge verification juga via POST kadang
  if (body.object === 'whatsapp_business_account' && body.entry) {
    for (const entry of body.entry) {
      for (const change of entry.changes || []) {
        if (change.field !== 'messages') continue;

        const value = change.value;
        const metadata = value.metadata;

        for (const msg of value.messages || []) {
          // Proses tiap pesan asinkron
          processMessage(msg, metadata).catch(err => {
            console.error('[CHATBOT] Error processing message:', err.message);
          });
        }
      }
    }
  }

  // Meta expects 200 OK immediately
  res.sendStatus(200);
}

module.exports = { handleWebhookGet, handleWebhookPost };
