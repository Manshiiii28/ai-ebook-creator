const express = require('express');
const router = express.Router();

const Ebook = require('../models/Ebook');
const jwt = require('jsonwebtoken');

const fetch = global.fetch || require('node-fetch');


// 🔐 AUTH MIDDLEWARE
const auth = function (req, res, next) {
  const header = req.headers.authorization;
  const token = header ? header.split(' ')[1] : null;

  if (!token) return res.status(401).json({ message: 'No token' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (e) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};


// 🔥 TEST MODELS (NO AUTH)
router.get('/test-models', async (req, res) => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`
    );

    const text = await response.text();
    console.log("📦 RAW MODELS RESPONSE:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      return res.status(500).json({
        error: "Invalid JSON from API",
        raw: text
      });
    }

    res.json(data);

  } catch (err) {
    console.log("❌ ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});


// 📘 GENERATE EBOOK
router.post('/generate', auth, async function (req, res) {
  try {
    console.log('📥 Generate called:', req.body);

    const { title, topic, author, language, style, wordCount, chapters } = req.body;

    if (!chapters || chapters.length === 0) {
      return res.status(400).json({ message: "Chapters required" });
    }

    const generatedChapters = [];

    for (let i = 0; i < chapters.length; i++) {
      const chapterTitle = chapters[i];

      const prompt = `
Write a detailed eBook chapter.

Title: ${title}
Chapter: ${chapterTitle}
Topic: ${topic}
Author: ${author}
Language: ${language}
Writing Style: ${style}
Word Count: ${wordCount}

Make it engaging and well structured.
`;

      // ✅ FINAL GEMINI 2.5 CALL (CORRECT)
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: prompt }]
              }
            ]
          })
        }
      );

      // ✅ SAFE RESPONSE HANDLE
      const text = await response.text();
      console.log("📡 RAW GEMINI RESPONSE:", text);

      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new Error("Invalid JSON from Gemini API");
      }

      if (!response.ok) {
        throw new Error(data.error?.message || "Gemini API Error");
      }

      const content =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No content generated";

      generatedChapters.push({
        title: chapterTitle,
        content: content
      });
    }

    // 💾 SAVE
    const ebook = await Ebook.create({
      user: req.userId,
      title,
      topic,
      author,
      language,
      style,
      chapters: generatedChapters,
    });

    res.status(201).json(ebook);

  } catch (err) {
    console.log('❌ ERROR:', err.message);
    res.status(500).json({ message: err.message });
  }
});


// 📚 GET USER BOOKS
router.get('/my-books', auth, async function (req, res) {
  try {
    const ebooks = await Ebook.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(ebooks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// 📖 GET SINGLE BOOK (ALWAYS LAST)
router.get('/:id', auth, async function (req, res) {
  try {
    const ebook = await Ebook.findOne({ _id: req.params.id, user: req.userId });

    if (!ebook) return res.status(404).json({ message: 'Not found' });

    res.json(ebook);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ❌ DELETE BOOK
router.delete('/:id', auth, async function (req, res) {
  try {
    await Ebook.findOneAndDelete({ _id: req.params.id, user: req.userId });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;