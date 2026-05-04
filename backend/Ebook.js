const express = require('express');
const router = express.Router();
const axios = require('axios');
const Ebook = require('../models/Ebook');
const jwt = require('jsonwebtoken');

const auth = function(req, res, next) {
  const header = req.headers.authorization;
  const token = header ? header.split(' ')[1] : null;
  if (!token) return res.status(401).json({ message: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch(e) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

router.post('/generate', auth, async function(req, res) {
  try {
    const title = req.body.title;
    const topic = req.body.topic;
    const author = req.body.author;
    const language = req.body.language;
    const style = req.body.style;
    const wordCount = req.body.wordCount;
    const chapters = req.body.chapters;
    const generatedChapters = [];
    for (let i = 0; i < chapters.length; i++) {
      const chapterTitle = chapters[i];
      const prompt = 'Write a chapter for eBook "' + title + '". Chapter: ' + chapterTitle + '. Language: ' + language + '. Style: ' + style + '. Words: ' + wordCount;
      const response = await axios.post('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=' + process.env.GEMINI_API_KEY, { contents: [{ role: 'user', parts: [{ text: prompt }] }] });
      const content = response.data.candidates[0].content.parts[0].text;
      generatedChapters.push({ title: chapterTitle, content: content });
    }
    const ebook = await Ebook.create({ user: req.userId, title: title, topic: topic, author: author, language: language, style: style, chapters: generatedChapters });
    res.status(201).json(ebook);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/my-books', auth, async function(req, res) {
  try {
    const ebooks = await Ebook.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(ebooks);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', auth, async function(req, res) {
  try {
    const ebook = await Ebook.findOne({ _id: req.params.id, user: req.userId });
    if (!ebook) return res.status(404).json({ message: 'Not found' });
    res.json(ebook);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', auth, async function(req, res) {
  try {
    await Ebook.findOneAndDelete({ _id: req.params.id, user: req.userId });
    res.json({ message: 'Deleted' });
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;