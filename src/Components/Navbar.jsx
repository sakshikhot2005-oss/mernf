import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">MyApp</h1>

      <div className="space-x-4">
        <Link
          to="/login"
          className="bg-white text-blue-600 px-4 py-2 rounded-lg"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;