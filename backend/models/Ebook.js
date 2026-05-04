const mongoose = require('mongoose');

const chapterSchema = new mongoose.Schema({
  title: String,
  content: String,
});

const ebookSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  topic: String,
  author: String,
  language: String,
  style: String,
  chapters: [chapterSchema],
}, { timestamps: true });

module.exports = mongoose.model('Ebook', ebookSchema);