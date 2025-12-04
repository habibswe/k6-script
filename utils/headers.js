import { ENV } from "../config/env.js";

export function authHeaders() {
  return {
    headers: {
      Authorization: `Bearer ${ENV.TOKEN}`,
      "Content-Type": "application/json",
    },
  };
}
