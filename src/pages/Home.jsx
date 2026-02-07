import MovieCard from "../components/MovieCard";
import "../css/Home.css"
import { useState } from "react";


function Home (){
    const[searchQuery, setSearchQuery] = useState("");
    const movies = [
        {id: 1, title: "John Wick world Of Balerina", relase_date: "2026"},
        {id: 2, title: "Teletubies", relase_date: "2006"},
        {id: 3, title: "Onanay", relase_date: "2016"},
    ];

    const handleSearch = (e) => {
        e.preventDefault()
        alert(searchQuery)
    };

    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input
                    type="text"
                    placeholder="Search for movies....."
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    />
            </form>

            <div className="movie-gird">
                {movies.map(
                    (movie) => 
                        movie.title.toLowerCase().startsWith(searchQuery) && (
                        <MovieCard movie={movie} key={movie.id} />

                    )
                )}
            </div>
        </div>
    )
}


export default Home;