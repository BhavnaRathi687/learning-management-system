import { Link } from "react-router-dom";
import { FaGraduationCap } from "react-icons/fa";
import { useSelector } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";

function Navbar() {
    const { user } = useSelector(
  (state) => state.auth
);

const handleLogout = async () => {
  try {
    await signOut(auth);
    alert("Logout Successful");
  } catch (error) {
    console.log(error);
  }
};
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {user && (
  <span className="font-medium">
    {user.email}
  </span>
)}

        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold"
        >
          <FaGraduationCap />
          LMS
        </Link>

        <div className="flex gap-6 font-medium">
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/my-learning">My Learning</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/admin" className="font-medium">Admin</Link>
        </div>

        <div className="flex gap-4">
          {user ? (
    <button
      onClick={handleLogout}
      className="bg-red-500 text-white px-4 py-2 rounded-lg"
    >
      Logout
    </button>
  ) : (
    <>
      <Link
        to="/login"
        className="px-4 py-2 border rounded-lg"
      >
        Login
      </Link>

      <Link
        to="/signup"
        className="px-4 py-2 bg-black text-white rounded-lg"
      >
        Signup
      </Link>
    </>
  )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;