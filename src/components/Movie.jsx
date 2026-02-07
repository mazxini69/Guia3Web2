/**
 * @param {object} movies
 * @param {Function} onSelectMovie
 */
export const MovieList = ({ movies, onSelectMovie }) => {
    return (
        <ul className="list list-movies">
            {movies.map((movie) => (
                <Movie
                    key={movie.imdbID}
                    movie={movie}
                    onSelectMovie={onSelectMovie}
                />
            ))}
        </ul>
    );
};

/**
 * @param {object} movie
 * @param {Function} onSelectMovie
 */
export function Movie({ movie, onSelectMovie }) {
    return (
        <li onClick={() => onSelectMovie(movie.imdbID)}>
            <img src={movie.Poster} alt={movie.Title} />
            <h3>{movie.Title}</h3>
            <div>
                <p>
                    <span>₁</span>
                    <span>{movie.Year}</span>
                </p>
            </div>
        </li>
    );
};