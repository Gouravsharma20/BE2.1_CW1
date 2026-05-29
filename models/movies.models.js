const mongoose = require("mongoose")

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    releaseYear: {
        type: Number,
        required: true
    },

    genre: [{
        type: String,
        enum: [
            "Action",
            "Comedy",
            "Drama",
            "Horror",
            "Romance",
            "Thriller",
            "Sci-Fi",
            "Fantasy",
            "Adventure",
            "Animation"
        ]
    }],

    director: {
        type: String,
        required: true
    },

    actors: [{
        type: String
    }],

    language: {
        type: String,
        required: true
    },

    country: {
        type: String,
        required: true
    },

    rating: {
        type: Number,
        min: 0,
        max: 10
    },

    plot: {
        type: String
    },

    awards: {
        type: String
    },

    posterUrl: {
        type: String
    },

    trailerUrl: {
        type: String
    }


})

const Movie = mongoose.model("Movie",movieSchema)

module.exports = Movie