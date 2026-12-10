import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import logo from "../assets/images/logo.png";

export default function NavBar() {
  const { currentUser, isAuthenticated, handleLogout } = useAuth();

  return (
    <div className="NavBar">
      <Link to={"/"}>
        <img src={logo} alt="Thrift Happens" width="150px" />
      </Link>
      <Link to="/browse">Browse Inventory</Link>
      {!isAuthenticated && (
        <div>
          <Link to="/login">Login</Link>
          <br />
          <Link to="/register">Register</Link>
        </div>
      )}
      {currentUser?.role === "customer" && <Link to="/shop">Shop</Link>}
      {currentUser?.role === "admin" && (
        <Link to="/admin">Inventory Management</Link>
      )}

      {isAuthenticated && (
        <div>
          <p>Welcome {currentUser?.username}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  );
}
