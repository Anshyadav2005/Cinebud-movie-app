import { Star } from "lucide-react";
import { Link } from "react-router-dom";

const Card = ({ title, date, img, rotateStyle, dimention, rateing ,id}) => {
  const Rating = Math.round(((rateing / 2) * 10) /10);
  return (
    <Link to={`/movie-details/${id}`} 
      className={` ${dimention} shrink-0 bg-[#2A2A2A] rounded-2xl overflow-hidden p-1 items-center ${rotateStyle} `}
    >
      <img
        className="h-[60%] rounded-t-2xl w-full"
        src={`https://image.tmdb.org/t/p/original${img}`}
        alt=""
      />
      <div className="h-[35%] flex flex-col py-1.5 px-2">
        <h1 className="text-sm h-lh text-nowrap">{title}</h1>
        <span className="text-xs text-[#B3B3B3]">{date}</span>
        <div className="flex gap-4 items-center">
          <span className="flex text-yellow-400 gap-1 text-sm">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={15}
                fill={star <= Rating ? "currentColor" : "none"}
              />
            ))}
          </span>
          <p className="text-[#FFFFFF]">{Rating}</p>
        </div>
      </div>
      
    </Link>
  );
};

export default Card;
