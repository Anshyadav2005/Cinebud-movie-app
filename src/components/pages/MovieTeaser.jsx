import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Trailer = () => {
  const { movie_id } = useParams();
  const navigate = useNavigate();
  const [videos, setVideos] = useState(null); // null = loading
  const [error, setError] = useState("");
  const token =import.meta.env.VITE_TMDB_TOKEN

  useEffect(() => {
    const getVideos = async () => {
      try {
        const res = await fetch(`https://api.themoviedb.org/3/movie/${movie_id}/videos`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch trailer");
        const data = await res.json();
        setVideos(data.results);
      } catch (err) {
        setError(err.message);
      }
    };
    getVideos();
  },[ movie_id ,token]);

  const youtube = videos?.filter((v) => v.site === "YouTube");
  const trailer =
    youtube?.find((v) => v.type === "Trailer") || youtube?.find((v) => v.type === "Teaser");

  return (
    <div className="min-h-screen p-4 flex flex-col gap-4">
      <button onClick={() => navigate(-1)} className="self-start">← Back</button>

      {error ? (<p>{error}</p>) : !videos ? (<p>Loading...</p>) : !trailer ? (<p>Trailer is not  available</p> ) : (
        <iframe
          className="w-full max-w-5xl mx-auto aspect-video"
          src={`https://www.youtube.com/embed/${trailer.key}`}
          title={trailer.name}
            allow="autoplay; encrypted-media; fullscreen"
        />
      )}
    </div>
  );
};

export default Trailer;