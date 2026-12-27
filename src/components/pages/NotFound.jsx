import notfound from "../../../public/assets/Notfound.mp4"
import { Link } from "react-router-dom";


const NotFound = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center gap-4">
      <Link to="/" className="bg-red-600 py-2 px-4 rounded-lg">Go Home</Link>
      <video src={notfound}  autoPlay muted loop
  playsInline className="w-4/5 aspect-video"/>
    </section>
  )
}

export default NotFound
