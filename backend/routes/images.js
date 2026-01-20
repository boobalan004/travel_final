const express = require('express');
const router = express.Router();

// Simple image generation proxy using Unsplash Source
// POST /api/images/generate
// Body: { prompt: string }
// Response: { success: true, url: '<image-url>' }

router.post('/generate', async (req, res) => {
  try {
    const { prompt } = req.body || {};
    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ success: false, error: 'Missing prompt string' });
    }

    const trimmed = prompt.trim();

    // If user provided a full http(s) URL, return it directly (caller likely supplied an image link)
    if (/^https?:\/\//i.test(trimmed)) {
      return res.json({ success: true, url: trimmed });
    }

    // Otherwise use Unsplash Source to return a relevant photo for the prompt.
    // This URL returns a 302 redirect to an actual image and can be used directly as an <img> src.
    const query = encodeURIComponent(trimmed || 'travel');
    const width = 1600;
    const height = 900;
    const unsplashUrl = `https://source.unsplash.com/${width}x${height}/?${query}`;

    // Respond with the Unsplash Source URL. Frontend <img> will follow the redirect to the image.
    return res.json({ success: true, url: unsplashUrl });
  } catch (err) {
    console.error('Error generating image:', err);
    return res.status(500).json({ success: false, error: 'Failed to generate image' });
  }
});

module.exports = router;
