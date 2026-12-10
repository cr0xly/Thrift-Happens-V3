import type { ChangeEvent, SubmitEvent } from "react";
import type { JwtPayload } from "jwt-decode";

export interface AuthFormData {
  username: string;
  password: string;
}

export type AuthMode = "login" | "register";

export interface AuthResponse {
  message: string;
  token?: string;
}

export interface useAuthFormReturn {
  formData: AuthFormData;
  postResponse: string;
  loading: boolean;
  handleOnChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleOnSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
}

export interface AuthFormComponentProps extends useAuthFormReturn {
  currentPage: string;
  nextPage: AuthMode;
}

export type userRole = "customer" | "admin";

export interface AuthToken extends JwtPayload {
  id: string;
  username: string;
  role: userRole;
}
