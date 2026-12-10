import { Link } from "react-router-dom";

export default function NotAuthorizedPage() {
  return (
    <div>
      <h2 style={{ color: "red" }}>Error: 403 - You are not authorized!</h2>
      <br />
      <Link to="/">Oops....Go back?</Link>
      <br />
    </div>
  );
}
