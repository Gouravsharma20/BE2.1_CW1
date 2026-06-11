const express = require("express")

const app = express()

const {initializeDatabase} = require("./db/db.connection")

require("dotenv").config()

const mongoose = require("mongoose")

const Movie = require("./models/movies.models")
const e = require("express")

app.use(express.json())

initializeDatabase()

app.get("/",(req,res)=>{
    res.json("Hello express code")
})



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

async function readMovieByTitle(movieTitle) {
    try {
        const movie = await Movie.findOne({title:movieTitle})
        return movie
    } catch(err) {
        res.status(500).json({error:"Failed to fetch movies"})
    }
}

app.get("/movies/:title" , async(req,res)=>{
    try {
        const movie = await readMovieByTitle(req.params.title)
        if (!movie) {
            res.status(404).json({error:"Movie not found"})
        } else {
            return res.json(movie)
        }
    } catch (err) {
        res.status(500).json({error:"Failed to fetch movie."})
    }
    
})

async function realAllMovies(){
    try {
        const allMovies = Movie.find()
        return allMovies
    } catch(err) {
        console.log("an error occured while reading all movies : ",err)
    }
}

app.get("/allMovies",async(req,res)=>{
    try {
        const allMovies = await realAllMovies()
        if(allMovies.length === 0) {
            res.status(404).json({error:"No movies found"})
        } else {
            res.status(200).json({message:"Movie found successfully",movies:allMovies})
        }

    } catch(err){
        res.send(500).json({error:"an error occured whie fetching movies"})
    }

})

async function findMovieByDirectorName(directorName) {
    try {
        const foundDirector = await Movie.find({director:directorName})
        return foundDirector
    } catch(err) {
        console.log("An error occured",err)
    }   
}

app.get("/director/:directorName",async(req,res)=>{
    try{
        const movies = await findMovieByDirectorName(req.params.directorName)
        if (movies.length === 0 ) {
            return res.status(404).json({error:"unable to find director"})
        } else {
            res.status(200).json({message:"movie found successfully",movie:movies})
        }
    } catch(err) {
        res.status(500).json({error:"An error occured while fetching director name"})
    }
})

const PORT = 5539

app.listen(PORT,()=>{
    console.log(`App is running on Port ${PORT}`)
})

createMovie(newMovie)