import { useState } from "react";
import type { AuthMode, AuthFormData, AuthToken } from "../types/authTypes";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

export default function useAuthForm(mode: AuthMode) {
  const [formData, setFormData] = useState<AuthFormData>({
    username: "",
    password: "",
  });
  const [postResponse, setPostResponse] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  //Handlers
  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOnSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setPostResponse("");
    try {
      const response = await axios.post(
        `http://localhost:3000/${mode}`,
        formData,
      );
      setPostResponse(response.data.message);
      if (mode === "login") {
        if (response.data.token) {
          Cookies.set("jwt-authentication", response.data.token, {
            sameSite: "strict",
            expires: 1 / 24,
          });
          const user = jwtDecode<AuthToken>(response.data.token);
          if (user.role === "admin") {
            navigate("/admin");
          } else {
            navigate("/shop");
          }
        } else {
          setPostResponse("Authentication token not found");
        }
      } else {
        setFormData({ username: "", password: "" });
      }
    } catch (error) {
      if (axios.isAxiosError<{ message: string }>(error)) {
        setPostResponse(
          error.response?.data.message ??
            "Unable to connect, Please try again.",
        );
      } else {
        setPostResponse("An unexpected error occurred, Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    formData,
    postResponse,
    loading,
    handleOnChange,
    handleOnSubmit,
  };
}
