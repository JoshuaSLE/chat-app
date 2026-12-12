import { api } from "./client";
import type { LoginUser, UserResponse } from "../types/users";

/**
 * Credentials of the user
 */
type Creds = { username: string; password: string };

/**
 * Login user
 *
 * @param b body of the request
 * @returns response of the request
 */
export const login = (b: Creds) =>
  api<LoginUser>("/auth/login", { method: "POST", body: JSON.stringify(b) });

/**
 * Logout user
 *
 * @returns response of the request
 */
export const logout = () => api<void>("/auth/logout", { method: "POST" });

/**
 * Get user info
 *
 * @returns response of the request
 */
export const getMe = () => api<UserResponse>("/auth/me");
