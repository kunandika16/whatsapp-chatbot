/**
 * Context Engine — mencari entry Knowledge Base yang relevan.
 */
const { entries } = require('./knowledge-base');

/**
 * Hitung relevance score berdasarkan kata kunci yang cocok.
 * @param {string} pesan - Pesan user
 * @param {string[]} keywords - Kata kunci dari entry KB
 * @returns {number} Skor 0-1
 */
function hitungRelevance(pesan, keywords) {
  const lower = pesan.toLowerCase();

  let matchCount = 0;
  for (const kw of keywords) {
    const kwLower = kw.toLowerCase();
    // Cek exact match atau partial
    if (lower.includes(kwLower)) {
      // Bonus untuk kata yg sama persis (bukan substring dari kata lain)
      const regex = new RegExp(`\\b${kwLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(lower)) {
        matchCount += 2; // exact word match
      } else {
        matchCount += 1; // substring match
      }
    }
  }

  // Normalisasi
  return matchCount / (keywords.length * 2);
}

/**
 * Ambil entry KB paling relevan.
 * @param {string} pesan - Pesan user
 * @param {number} limit - Maks entry (default 3)
 * @returns {Array} Array [{ entry, score }]
 */
function getRelevantContext(pesan, limit = 3) {
  const scored = entries.map(entry => ({
    entry,
    score: hitungRelevance(pesan, entry.keywords) * entry.prioritas,
  }));

  scored.sort((a, b) => b.score - a.score);

  // Filter minimal ada relevance
  return scored.filter(s => s.score > 0.01).slice(0, limit);
}

module.exports = { getRelevantContext };
