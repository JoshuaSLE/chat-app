/**
 * Represents an error that occurred in the API
 *
 * @param status - The HTTP status code
 * @param message - The error message
 */
export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

/**
 * Makes a request to the API
 *
 * @param path - The path to the API endpoint
 * @param init - The request init object
 * @returns The response from the API
 */
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init.headers },
  });
  if (!res.ok) throw new ApiError(res.status, await res.text());
  return res.status === 204 ? (undefined as T) : res.json();
}
