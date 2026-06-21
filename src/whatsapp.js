/**
 * Kirim pesan via Meta WhatsApp Cloud API.
 */
const axios = require('axios');

const API_VERSION = 'v22.0';
const BASE_URL = `https://graph.facebook.com/${API_VERSION}`;

function getPhoneId() {
  const id = process.env.WHATSAPP_PHONE_ID;
  if (!id) throw new Error('WHATSAPP_PHONE_ID not set');
  return id;
}

function getToken() {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  if (!token) throw new Error('WHATSAPP_ACCESS_TOKEN not set');
  return token;
}

/**
 * Kirim pesan teks biasa.
 * @param {string} to - Nomor tujuan (format internasional, tanpa +)
 * @param {string} text - Isi pesan
 */
async function sendText(to, text) {
  const url = `${BASE_URL}/${getPhoneId()}/messages`;

  const payload = {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to,
    type: 'text',
    text: { body: text },
  };

  try {
    const res = await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${getToken()}`,
        'Content-Type': 'application/json',
      },
    });
    console.log(`[WA] Sent to ${to}: ${text.slice(0, 60)}...`);
    return res.data;
  } catch (err) {
    console.error('[WA] Send error:',
      err.response?.data || err.message
    );
    throw err;
  }
}

/**
 * Kirim reaction (emoji) ke pesan — kasih tanda "lagi ngetik".
 */
async function sendReaction(to, messageId, emoji = '👍') {
  const url = `${BASE_URL}/${getPhoneId()}/messages`;

  const payload = {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to,
    type: 'reaction',
    reaction: { message_id: messageId, emoji },
  };

  try {
    await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${getToken()}`,
        'Content-Type': 'application/json',
      },
    });
  } catch (err) {
    // Gagal reaction bukan fatal
  }
}

/**
 * Kirim typing indicator — bilang "lagi ngetik".
 */
async function sendTyping(to) {
  const url = `${BASE_URL}/${getPhoneId()}/messages`;

  const payload = {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to,
    type: 'text', // WA API tidak punya typing indicator langsung, kirim reaction dulu
  };

  try {
    await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${getToken()}`,
        'Content-Type': 'application/json',
      },
      timeout: 3000,
    });
  } catch (_) {}
}

module.exports = { sendText, sendReaction };
