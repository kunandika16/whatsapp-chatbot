/**
 * Chatbot AI — RAG pipeline.
 *
 * Alur:
 *   1. Terima pesan user dari webhook
 *   2. Cari konteks relevan dari Knowledge Base
 *   3. Kirim ke LLM (OpenAI-compatible) dengan konteks bisnis
 *   4. Balas via WhatsApp API
 */
const { sendText, sendReaction } = require('./whatsapp');
const { getRelevantContext } = require('./context-engine');

/**
 * Proses 1 pesan masuk.
 * Dipanggil dari webhook handler.
 */
async function processMessage(msg, metadata) {
  const msgId = msg.id;
  const from = msg.from; // nomor pengirim
  const msgType = msg.type;

  // Abaikan pesan status (delivered/read)
  if (msgType === 'button' || msgType === 'interactive') return;

  // Hanya proses tipe text
  if (msgType !== 'text') {
    await sendReaction(from, msgId, '🙏');
    return;
  }

  const text = msg.text.body.trim();
  console.log(`[CHAT] From ${from}: ${text.slice(0, 100)}`);

  // Kirim reaction biar user tau lagi diproses
  await sendReaction(from, msgId, '⏳');

  try {
    const jawaban = await generateResponse(text, from);
    await sendText(from, jawaban);
  } catch (err) {
    console.error('[CHATBOT] generateResponse error:', err.message);
    await sendText(from, 'Maaf, lagi error teknis. Coba ulang beberapa saat lagi ya.');
  }
}

/**
 * Generate jawaban pake AI + konteks KB.
 *
 * Mode AI: pake OpenAI-compatible API (OpenAI, DeepSeek, Grok, dll).
 * Fallback: kalo AI error, pake jawaban langsung dari KB.
 */
async function generateResponse(pesan, from) {
  const apiKey = process.env.AI_API_KEY;
  const baseUrl = (process.env.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/+$/, '');
  const model = process.env.AI_MODEL || 'gpt-4o-mini';
  const namaBisnis = process.env.NAMA_BISNIS || 'Kami';

  // Cari konteks relevan
  const relevant = getRelevantContext(pesan);
  const konteksKB = relevant.map(r => {
    return `[${r.entry.kategori.toUpperCase()}]\n${r.entry.jawaban}`;
  }).join('\n\n');

  // System prompt
  const systemPrompt = `Kamu adalah asisten customer service WhatsApp untuk ${namaBisnis}, sebuah perusahaan desain interior dan kontraktor bangunan.

### Tugas:
- Jawab pertanyaan calon客户 dengan ramah, natural, bahasa Indonesia gaul santai.
- Gunakan informasi dari KNOWLEDGE BASE di bawah ini sebagai referensi.
- Kalo pertanyaan di luar konteks bisnis, arahkan kembali ke layanan yang relevan.
- Kalo user minta info spesifik yang gak ada di KB, jawab jujur "saya cek dulu ya" atau arahkan ke konsultasi langsung.
- Jangan pake em dash (—). Ganti dengan koma atau titik.
- Jangan lebay, cukup informatif dan membantu.
- Jawab maksimal 3 paragraf pendek, tidak lebih dari 500 karakter.

### Knowledge Base:
${konteksKB || "(Belum ada data khusus. Jawab berdasarkan pengetahuan umum tentang desain interior.)"}

### Aturan tambahan:
- Kalo user hanya salam, balas salam dan tanya bisa bantu apa.
- Kalo user minta portofolio, tawarkan kirim link Instagram/gallery.
- Kalo user nanya harga, sebutkan estimasi range, lalu ajak konsultasi gratis.
- Jangan pernah minta transfer uang di chat ini.
- Jangan invent info palsu.`;

  // Coba pake AI
  if (apiKey) {
    try {
      const response = await callLLM(baseUrl, apiKey, model, systemPrompt, pesan);
      if (response) return response;
    } catch (err) {
      console.warn('[AI] LLM failed, falling back to KB:', err.message);
    }
  }

  // Fallback: jawab langsung dari KB
  const best = relevant[0];
  if (best && best.score > 0.1) {
    return best.entry.jawaban;
  }

  // Fallback total
  return `Halo! 👋 Ada yang bisa kami bantu? Coba tanya soal layanan, harga, atau proses renovasi. Kami siap konsultasi gratis.`;
}

/**
 * Panggil OpenAI-compatible API.
 */
async function callLLM(baseUrl, apiKey, model, systemPrompt, userMessage) {
  const https = require('https');

  const payload = JSON.stringify({
    model,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage },
    ],
    max_tokens: 500,
    temperature: 0.7,
  });

  return new Promise((resolve, reject) => {
    const url = new URL('/chat/completions', baseUrl);

    const options = {
      hostname: url.hostname,
      port: url.port || 443,
      path: url.pathname,
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
      },
      timeout: 15000,
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.choices && parsed.choices[0]?.message?.content) {
            resolve(parsed.choices[0].message.content.trim());
          } else {
            reject(new Error(parsed.error?.message || 'No response'));
          }
        } catch (e) {
          reject(new Error('Parse failed: ' + data.slice(0, 200)));
        }
      });
    });

    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
    req.write(payload);
    req.end();
  });
}

module.exports = { processMessage };
