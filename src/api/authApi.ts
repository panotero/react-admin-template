import { apiCall } from "./apiCall";
import type { LoginResponse } from "../types/auth";

export const login = (data: { email: string; password: string }) =>
  apiCall<LoginResponse>({
    mode: "POST",
    payload: data,
    url: "/login",
  });

export const logout = () =>
  apiCall<{ message: string }>({
    mode: "POST",
    url: "/logout",
  });
