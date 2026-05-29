const {initializeDatabase} = require("./db/db.connection")

require("dotenv").config()

const mongoose = require("mongoose")

const Movie = require("./models/movies.models")

// initializeDatabase()

const newMovie = {
    title: "The Last Horizon",
    releaseYear: 2021,
    genre: ["Action", "Adventure"],
    director: "Christopher Kane",
    actors: ["Ryan Cooper", "Emma Stone"],
    language: "English",
    country: "USA",
    rating: 8.2,
    plot: "A former soldier fights to save humanity from an alien invasion.",
    awards: "Best Visual Effects",
    posterUrl: "https://example.com/poster1.jpg",
    trailerUrl: "https://example.com/trailer1.mp4"
}

async function createMovie(newMovie){
    await initializeDatabase()
    try{
        const movie = new Movie(newMovie)
        const saveMovie = await movie.save()
        console.log("new data saved successfully as ",saveMovie)

    } catch(error) {
        throw error
    }
}

createMovie(newMovie)