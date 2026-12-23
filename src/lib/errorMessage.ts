/** Supabase can return plain error objects as well as Error instances. */
export function errorMessage(error: unknown, fallback = "Could not save changes") {
  if (error && typeof error === "object" && "message" in error &&
      typeof error.message === "string" && error.message.trim()) {
    return error.message;
  }
  return fallback;
}
