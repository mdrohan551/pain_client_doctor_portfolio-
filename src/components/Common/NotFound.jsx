import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary-500 p-8">
      <div className="text-center text-white">
        <h1 className="text-9xl font-bold mb-4 drop-shadow-lg">404</h1>
        <h2 className="text-4xl font-semibold mb-4">Page Not Found</h2>
        <p className="text-lg mb-8 opacity-90">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-block px-8 py-3.5 bg-white text-primary-600 font-semibold rounded-lg hover:shadow-xl hover:-translate-y-0.5 transform transition-all">
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
