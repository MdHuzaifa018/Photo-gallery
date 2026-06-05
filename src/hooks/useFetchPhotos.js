// PURPOSE:
//   Encapsulates all data-fetching logic for photos in one reusable hook.
//   Any component that needs photos just calls useFetchPhotos() and gets
//   { photos, loading, error } back — it doesn't need to know HOW they're fetched.

import { useState, useEffect } from 'react';

const API_URL = "https://picsum.photos/v2/list?limit=30";

function useFetchPhotos(){
    // State 1: State to hold the photos
    const [photos, setPhotos] = useState([]); // The actual photo data
    // State 2: State to track loading status
    // When true, it means the fetch is in progress. When false, it means the fetch is done (either success or error).
    const [loading, setLoading] = useState(true); 
    // State 3: State to hold any error that occurs during fetching
    const [error, setError] = useState(null); // Will hold error message if fetch fails

    // useEffect to perform the fetch when the component mounts
    useEffect(()=>{
        // Define an async function to fetch photos
        async function fetchPhotos(){
            try {
                setLoading(true); // Start Loading
                setError(null); // Clear previous errors

                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error(`HTTP Erroe: ${response.status}`);

                }
                //
                const data = await response.json();// Parse JSON response
                setPhotos(data); // Update photos state with fetched data
            } catch (err) {
                setError(err.message); // Update error state with error message
            } finally {
                setLoading(false); // End Loading
            }
            
        }
        fetchPhotos()
    },[]) // Empty dependency array means this runs once on mount

    // Return the photos, loading status, and error to any component that calls this hook
    return {photos, loading, error};

}

export default useFetchPhotos;