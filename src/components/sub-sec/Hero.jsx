import { Star } from "lucide-react";
import { Link } from "react-router-dom";
const Hero = (props) => {
  const img = props.MovieData?.backdrop_path;
  const imgPath = img ? `https://image.tmdb.org/t/p/original${img}` : "";
  const rating = Math.floor((props.MovieData?.vote_average / 2).toFixed(1));


  return (
    <div className="h-full w-full flex overflow-hidden font-inter rounded-2xl ">
      <div className="h-full w-1/2  flex flex-col z-10 gap-4 py-6 px-6">
        <h1 className="text-red-600 font-bold text-[10px] md:text-xl">TODAY SPECIAL </h1>
        <h1 className="text-xl tracking-tighter md:text-6xl text-nowrap whitespace-break-spaces font-extrabold">
          {props.MovieData?.title}
        </h1>
        <p className="text-[10px] md:text-sm whitespace-nowrap overflow-hidden text-ellipsis">{props.MovieData?.overview}</p>
        <div className="flex gap-2 text-yellow-400">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={25}
              fill={star <= rating ? "currentColor" : "none"}
            />
          ))}
          <span className="text-[#FFFFFF] md:text-2xl text-[10px]">{rating ? rating.toFixed(1) : "N/A"}</span>
        </div>
        <div className="flex gap-4">
          {props.MovieData && (  <Link to={`/movie-teaser/${props.MovieData.id}`}
          className="active:scale-95 bg-red-600 md:text-lg text-[12px] md:py-2 py-1 md:px-4 px-2 rounded-lg text-nowrap">  Watch Trailer</Link>
)}
          <Link to={`/movie-details/${props.MovieData?.id}`} className="active:scale-95 border-2 border-[#2A2A2A] md:text-lg text-[12px] md:py-2 py-1 md:px-4 px-2 text-nowrap rounded-lg">
             View Details
          </Link>
        </div>
      </div>
      <Link
        to={`/movie-details/${props.MovieData?.id}`}
        className="relative h-auto w-1/2 bg-amber-700  bg-cover bg-center"
        style={{ backgroundImage: `url(${imgPath})` }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/60 to-transparent" />
      </Link>
    </div>
  );
};

export default Hero;
