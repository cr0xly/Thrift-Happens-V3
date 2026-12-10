import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import type { AuthToken } from "../types/authTypes";

export default function useAuth() {
  const navigate = useNavigate();
  const token = Cookies.get("jwt-authentication");
  const getCurrentUser = (): AuthToken | null => {
    if (!token) {
      return null;
    }

    try {
      const decodedToken = jwtDecode<AuthToken>(token);
      return decodedToken;
    } catch {
      return null;
    }
  };

  const currentUser = getCurrentUser();
  const isAuthenticated = !!currentUser; // currentUser !== null;

  const handleLogout = () => {
    Cookies.remove("jwt-authentication");
    navigate("/login");
  };

  return {
    navigate,
    token,
    getCurrentUser,
    currentUser,
    isAuthenticated,
    handleLogout,
  };
}
