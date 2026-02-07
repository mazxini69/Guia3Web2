import { useEffect, useState } from "react";
import { API_KEY } from "./useFetchMovies";

/**
 * @param {string} selectedId
 * @returns {object}
 */
export function useFetchMovieDetails(selectedId) {
    const [movie, setMovie] = useState({});
    const [isLoading, setLoading] = useState(false);
    const [error, setError] = useState("");
    
    useEffect(() => {
        if (!selectedId) {
            setMovie({});
            setError("");
            return;
        }

        async function fetchMovieDetails() {
            try {
                setLoading(true);
                setError(null);
                
                const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${selectedId}`);
                
                if (!response.ok) {
                    throw new Error("Error al cargar detalles de la pelicula");
                }
                
                const data = await response.json();

                setMovie(data);
            } catch (err) {
                setError(err.message);
                setMovie({});
            } finally {
                setLoading(false);
            }
        }
        
        fetchMovieDetails();
    }, [selectedId]);
    return { movie, isLoading, error };
}
