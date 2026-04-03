const mongoose2 = require('mongoose');

const BlogPostSchema = new mongoose2.Schema({
    title: String,
    content: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose2.model('BlogPost', BlogPostSchema);