import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getMovie } from "./api";
import { useState } from "react";

const Movie = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data: movie, isPending, isError, error, isFetching } = useQuery({
        queryKey: ['movies', id],
        queryFn: () => getMovie(id),
    });

    if (isPending) {
        return <div>Loading movie...</div>;
    }

    if (isError) {
        return <div>Error: {error.message}</div>;
    }

    return (
        <>
        {movie ?
            <div>
                <h1>{movie.title} Details</h1>
                <p>Year: {movie.year}</p>
                <p>Genre: {movie.genre}</p>
                <button onClick={() => navigate(-1)}>Back to Movies</button>
            </div> 
            :<h1>Movie not found</h1>    
}       </>
    );
}

export default Movie;