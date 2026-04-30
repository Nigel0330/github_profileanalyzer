import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-purple-400 mb-4">404</h1>
      <p className="text-gray-400 mb-6">Page not found</p>
      <Link to="/" className="text-purple-400 hover:text-purple-300 underline">
        Go back home
      </Link>
    </div>
  );
}

export default NotFound;
