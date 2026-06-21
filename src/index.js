require('dotenv').config();

const express = require('express');
const { handleWebhookGet, handleWebhookPost } = require('./webhook');

const app = express();
const PORT = process.env.PORT || 3002;

// Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Webhook WhatsApp
app.get('/webhook/whatsapp', handleWebhookGet);
app.post('/webhook/whatsapp', handleWebhookPost);

// 404
app.use((req, res) => res.status(404).json({ error: 'not found' }));

app.listen(PORT, () => {
  console.log(`WhatsApp Chatbot running on port ${PORT}`);
  console.log(`Webhook: POST /webhook/whatsapp`);
  console.log(`Health:  GET /health`);
});
