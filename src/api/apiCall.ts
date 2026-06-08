import apiClient from "./apiClient";
import type { ApiCallOptions } from "./types";

export async function apiCall<T>({
  mode = "GET",
  payload = null,
  url,
}: ApiCallOptions): Promise<T> {
  let method = mode.toUpperCase();

  if (method === "UPDATE") {
    method = "PUT";
  }

  try {
    const response = await apiClient({
      method,
      url,
      data: payload,
    });

    return response.data as T;
  } catch (error: any) {
    console.error(error);

    throw {
      status: error.response?.status,
      message: error.response?.data?.message || "Something went wrong.",
      errors: error.response?.data?.errors || {},
    };
  }
}
