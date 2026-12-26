
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen bg-[#EAF8FF] flex flex-col justify-center items-center gap-4">
      <h1 className="text-6xl font-bold text-sky-500">404</h1>
      <h2 className="text-2xl font-bold text-sky-600">Page Not Found</h2>
      <Link to="/" className="bg-sky-400 text-white px-6 py-3 rounded-full">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
