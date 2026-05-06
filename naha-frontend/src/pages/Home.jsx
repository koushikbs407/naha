import Hero from "../components/Hero";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-white text-slate-800 overflow-auto">
      <header className="flex justify-between items-center px-6 md:px-10 py-4 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          NaHa
        </h1>
        <div className="flex gap-3">
          {user ? (
            <Link
              to="/dashboard"
              className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors duration-200 text-sm"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-5 py-2.5 text-blue-600 border border-blue-200 rounded-xl font-medium hover:bg-blue-50 transition-colors duration-200 text-sm"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors duration-200 text-sm"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </header>
      <Hero />
    </div>
  );
};

export default Home;
