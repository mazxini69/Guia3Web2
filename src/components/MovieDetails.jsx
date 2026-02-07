import React, { useEffect, useState } from 'react';
import { useFetchMovieDetails } from '../hook/useFetchMovieDetails';
import StarRating from './StarRating';



/**
 * @param {object} props
 * @param {string} props.selectedId
 * @param {Function} props.onCloseMovie
 * @param {Function} props.onAddWatched
 * @param {Function} props.watched
 */
export const MovieDetails = ({ selectedId, onCloseMovie, onAddWatched, watched }) => {
// Hook personalizado para obtener los detalles de la película
    const { movie, error, isLoading } = useFetchMovieDetails(selectedId);
// Extraemos la información relevante de la película
    const {
        Title: title,
        Year: year,
        Poster: poster,
        Runtime: runtime,
        imdbRating,
        Plot: plot,
        Released: released,
        Actors: actors,
        Director: director,
        Genre: genre
    } = movie;

    const [userRating, setUserRating] = useState(0);
    const isWatched = watched.some(movie => movie.imdbID === selectedId);
    const watchedUserRating = watched.find(movie => movie.imdbID === selectedId)?.userRating;

    function handleAdd() {
        const newMovie = {
            imdbID: selectedId,
            Title: title,
            Year: year,
            Poster: poster,
            imdbRating: Number(imdbRating),
            Runtime: Number(runtime.split(" ")[0]), // Extrae solo el número de mins
            UserRating: userRating
        };

        onAddWatched(newMovie);
        onCloseMovie();
    }

    return (
    <div className="details">
        {isLoading ? (
            <p className="loader">Cargando...</p>
) : (
<>
 {error && <p className="error">⛔ {error}</p>}
<header>
    <button className="btn-back" onClick={onCloseMovie}>
        &larr;
</button>
<img src={poster} alt={`Poster de ${title}`} />
<div className="details-overview">
<h2>{title}</h2>
<p>{released} &bull; {runtime}</p>
<p>{genre}</p>
<p><span>⭐</span>{imdbRating} IMDB rating</p>
</div>
</header>
<section>
<div className="rating">
{!isWatched ? (
<>
{/* Calificación con estrellas */}
<StarRating maxRating={10} size={18}
onSetRating={setUserRating} />
{userRating > 0 && (
<button className="btn-add"
onClick={handleAdd}>
+ Agregar a la lista
</button>
)}
</>
) : (
<p>Has calificado esta película con
{watchedUserRating} ⭐</p>
)}
</div>
<p><em>{plot}</em></p>
<p><b>Elenco:</b> {actors}</p>
<p><b>Director:</b> {director}</p>
</section>
</>
)}
</div>
);
}