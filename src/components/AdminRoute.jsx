import { Navigate } from "react-router-dom";
import { auth } from "../services/firebase";

function AdminRoute({ children }) {
  const user = auth.currentUser;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.email !== "bhavnarathi796@gmail.com") {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default AdminRoute;