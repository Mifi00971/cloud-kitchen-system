import { Navigate } from "react-router-dom";

function RequireUserAuth({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/user-login" replace />;
  }

  return children;
}

export default RequireUserAuth;