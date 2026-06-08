export interface ApiCallOptions {
  mode?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "UPDATE";
  payload?: any;
  url: string;
}
