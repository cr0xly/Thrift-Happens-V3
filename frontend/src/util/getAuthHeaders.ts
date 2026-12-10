import Cookies from "js-cookie";

export default function getAuthorHeader() {
  const token = Cookies.get("jwt-authentication");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
}
