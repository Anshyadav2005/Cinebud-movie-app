import { useEffect, useState } from "react";
import { Link, useParams,useNavigate } from "react-router-dom";
import { Star } from "lucide-react";

const MovieDetails = () => {
  const { id } = useParams(); 
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");
  const nevigate =useNavigate();
  const token = import.meta.env.VITE_TMDB_TOKEN;

  useEffect(() => {
    const getMovie = async () => {
      try {
        setMovie(null);
        const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Movie not found");
        setMovie(await res.json());
      } catch (err) {
        setError(err.message);
      }
    };
    getMovie();
  },[id,token]);

  if (error) return <p className="p-4">{error} <button className="absolute z-50 hover:cursor-pointer" 
       onClick={()=>{nevigate(-1)}}>← Back</button> </p>;

       
  if (!movie) return <p className="p-4">Loading...</p>;


  return (
    <div className="min-h-screen">
       <button className="absolute z-50 hover:cursor-pointer" 
       onClick={()=>{nevigate(-1)}}>← Back</button> 
      <div
        className="h-64 md:h-96 bg-cover bg-center relative"
        style={{ backgroundImage: `url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})` }}
      >
        <div className="absolute inset-0 bg-linear-to-t from-black to-transparent" />
          
      </div>

      <div className="px-4 md:px-10 flex flex-col md:flex-row gap-6 -mt-24 relative">
        {movie.poster_path && (
          <img
            className="w-40 md:w-60 rounded-2xl self-start"
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
        )}

        <div className="flex flex-col gap-3">
          <h1 className="text-3xl md:text-5xl font-bold">{movie.title}</h1>
          <p className="text-sm text-[#B3B3B3]">
            {movie.release_date?.slice(0, 4)} · {movie.runtime} min ·{" "}
            {movie.genres.map((g) => g.name).join(", ")}
          </p>
          <p className="flex gap-1 items-center text-yellow-400">
            <Star size={18} fill="currentColor" /> {Math.floor((movie.vote_average / 2).toFixed(1))} / 5
          </p>
          <p className="max-w-2xl">{movie.overview}</p>
          <Link
            to={`/movie-teaser/${movie.id}`}
            className="bg-red-600 py-2 px-4 rounded-lg md:w-fit text-center active:scale-95"
          >
            Watch Trailer
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;