const mongooes = require('mongoose')

const bookSchema = new mongooes.Schema({
    title: {
        type: String,
        required: true, // book must have a title
        trim: true
    },
    author: {
        type: String,
        required: true,
        trim: true
    },
    genre: {
        type: String,
        required: true
    },
    publishedYear: {
        type: Number,
        required: true
    },
    pages: {
        type: Number,
        required: true
    },
    language: {
        type: String,
        default: 'English'
    },
    available: {
        type: Boolean,
        default: true // is the book available for borrowing or purchase
    },
    createdAt: {
        type: Date,
        default: Date.now
    }

})
const ceratebook = mongooes.model('booksinformation',bookSchema)
module.exports = ceratebook 