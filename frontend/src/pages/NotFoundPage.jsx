// src/pages/NotFoundPage.jsx
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col justify-center items-center text-center px-6">
      <h1 className="text-6xl md:text-8xl font-bold text-gray-300 mb-6">404</h1>
      <h2 className="text-3xl md:text-4xl font-semibold mb-4">Page Not Found</h2>
      <p className="text-gray-500 mb-8 max-w-md">
        Oops! The page you are looking for doesn’t exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-6 py-3 border border-gray-400 rounded-lg hover:bg-gray-50 transition font-medium"
      >
        Go Back Home
      </Link>
    </div>
  );
}
