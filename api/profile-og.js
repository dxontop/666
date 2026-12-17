
const descriptions = require('../profileDescriptions.json');

const DEFAULT_DESCRIPTION =
  "𝙊𝙣𝙚 𝙤𝙖𝙩𝙝. 𝙒e  𝙬𝙖𝙡𝙠 𝙬𝙝𝙚𝙧𝙚 𝙖𝙣𝙜𝙚𝙡𝙨 𝙬𝙤𝙣'𝙩.";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

module.exports = (req, res) => {
  const slug = String(req.query.slug || '').toLowerCase();

  const description = descriptions[slug] || DEFAULT_DESCRIPTION;

  const safeSlug = escapeHtml(slug);
  const safeDescription = escapeHtml(description);

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=60');

  return res.status(200).send(`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>666 | ${safeSlug}</title>
<meta property="og:type" content="website">
<meta property="og:title" content="666">
<meta property="og:description" content="${safeDescription}">
<meta name="description" content="${safeDescription}">
<meta name="theme-color" content="#070304">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="666">
<meta name="twitter:description" content="${safeDescription}">
</head>
<body>
666 | ${safeSlug}
</body>
</html>`);
};
