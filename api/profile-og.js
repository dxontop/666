
const descriptions = require('../profileDescriptions.json');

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
  const description = descriptions[slug];

  if (!description) {
    return res.status(404).send('Profile not found');
  }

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
</head>
<body>666 | ${safeSlug}</body>
</html>`);
};
