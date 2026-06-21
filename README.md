# WhatsApp Chatbot — Desain Interior & Kontraktor

Chatbot AI untuk menjawab pertanyaan seputar jasa desain interior dan kontraktor bangunan via WhatsApp. Terintegrasi dengan **Meta WhatsApp Cloud API** resmi — nama bisnis muncul sebagai pengirim.

## Fitur

- 🤖 **AI RAG** — jawab pertanyaan bebas tentang layanan, harga, proses, material
- 📚 **Knowledge Base** — semua info bisnis tersimpan (layanan, harga, portofolio, kontak)
- 🔌 **Meta Official API** — bukan third-party, nama bisnis resmi sebagai pengirim
- ⚡ **Cepat** — respon dalam detik
- 🧩 **Mudah dikustom** — tinggal edit file `knowledge-base.js`
- 📦 **Siap deploy** — Express + PM2

## Struktur

```
whatsapp-chatbot/
├── src/
│   ├── index.js            # Entry point Express server
│   ├── webhook.js          # Handler webhook Meta (verify + receive)
│   ├── whatsapp.js         # Kirim pesan via Meta API
│   ├── chatbot.js          # AI logic + RAG pipeline
│   ├── knowledge-base.js   # Knowledge base bisnis
│   └── context-engine.js   # Pencocok pertanyaan ke KB
├── .env.example            # Template environment
├── .gitignore
├── package.json
└── README.md
```

## Setup

### 1. Meta WhatsApp Cloud API

1. Buka [developers.facebook.com](https://developers.facebook.com)
2. Buat app → tipe **Business**
3. Tambah produk **WhatsApp** → setup
4. Dapatkan:
   - **Phone Number ID** (dari dashboard WA)
   - **Permanent Access Token** (atau temporary token untuk testing)
5. Set **Webhook URL** nanti setelah deploy: `https://domain.com/webhook/whatsapp`
6. **Verify Token**: isi bebas (misal `interior123`), cocokkan dengan `WEBHOOK_VERIFY_TOKEN` di env

### 2. Deploy

```bash
# Clone
git clone https://github.com/kunandika16/whatsapp-chatbot.git
cd whatsapp-chatbot

# Install
npm install

# Copy env
cp .env.example .env
# Edit .env → isi token, nomor, dll

# Run
npm start                    # development
npm run pm2                  # production via PM2
```

### 3. Environment Variables

| Variable | Deskripsi | Contoh |
|---|---|---|
| `PORT` | Port server | `3002` |
| `WEBHOOK_VERIFY_TOKEN` | Token verifikasi webhook | `interior123` |
| `WHATSAPP_PHONE_ID` | Phone Number ID dari Meta | `123456789` |
| `WHATSAPP_TOKEN` | Permanent Access Token | `EAAT...` |
| `AI_API_KEY` | API key LLM (OpenAI/DeepSeek/dll) | `sk-...` |
| `AI_BASE_URL` | Base URL LLM provider | `https://api.openai.com/v1` |
| `AI_MODEL` | Model LLM | `gpt-4o-mini` |

### 4. Setup di Meta Developer Portal

1. **Webhook**: `https://domainkamu.com/webhook/whatsapp`
2. **Verify Token**: isi sama dengan `WEBHOOK_VERIFY_TOKEN`
3. Subscribe ke field: `messages`, `message_deliveries`, `message_reads`
4. Setelah diverifikasi, webhook aktif ✅

## Kustomisasi Knowledge Base

Edit `src/knowledge-base.js` — semua informasi bisnis lo:

```js
// Layanan
{ kategori: "layanan", pertanyaan: ["desain interior", "renovasi"], 
  jawaban: "Kami menyediakan..." }

// Harga  
{ kategori: "harga", pertanyaan: ["berapa biaya", "harga"],
  jawaban: "Estimasi mulai dari Rp..." }
```

Format: array of objects dengan `kategori`, `keywords`, `jawaban`.

## API Endpoints

| Method | Path | Deskripsi |
|---|---|---|
| `GET` | `/webhook/whatsapp` | Verifikasi webhook (Meta) |
| `POST` | `/webhook/whatsapp` | Terima pesan masuk |
| `GET` | `/health` | Health check |

## Deploy ke VPS

Sudah ada PM2 + Nginx di VPS. Tinggal:

```bash
cd /home/ubuntu/whatsapp-chatbot
npm install
npm run pm2
```

Lalu setup Nginx reverse proxy ke port yang dipilih.
