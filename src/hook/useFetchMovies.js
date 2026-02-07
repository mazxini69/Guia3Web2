import { useEffect, useState } from "react";

export const API_KEY = "ebf33583";

/**
 * @param {string} query
 * @returns {object}
 */
export function useFetchMovies(query) {
    const [movies, setMovies] = useState([]);
    const [isLoading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (query.length < 3) {
            setMovies([]);
            setError("");
            return;
        }

        async function fetchMovies() {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);

                if (!response.ok) {
                    throw new Error("Error al cargar peliculas");
                }

                // Movemos esto fuera del if de error
                const data = await response.json();

                if (data.Response === "False") {
                    throw new Error("No se encontraron resultados");
                }
                
                setMovies(data.Search);

            } catch (err) { // Ahora el try está bien cerrado antes del catch
                setError(err.message);
                setMovies([]);
            } finally {
                setLoading(false);
            }
        }

        fetchMovies();
    }, [query]);

    return { movies, isLoading, error };
}