import { afterEach, beforeEach, it, expect, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import App from "@/App";
import { useAuthStore } from "@/store/authStore";

vi.mock("jsmediatags", () => ({ default: { read: vi.fn() } }));
vi.mock("@/integrations/supabase/client", () => {
  const result = { data: [], count: 0, error: null };
  function query() {
    return Object.assign(Promise.resolve(result), {
      select: query, order: query, eq: query, single: query, maybeSingle: query, limit: query,
    });
  }
  return { supabase: {
    from: query,
    rpc: async () => ({ data: true, error: null }),
    auth: {
      onAuthStateChange: (callback: (event: string, session: unknown) => void) => {
        callback("INITIAL_SESSION", { user: { id: "admin-id" } });
        return { data: { subscription: { unsubscribe: vi.fn() } } };
      },
    },
  } };
});

beforeEach(() => useAuthStore.setState(useAuthStore.getInitialState()));
afterEach(cleanup);

it.each([
  ["dashboard", "Dashboard"],
  ["upload", "Upload Song"],
  ["bulk-upload", "Bulk Upload Songs"],
  ["upload-album", "Upload Album"],
  ["songs", "Manage Songs"],
  ["albums", "Manage Albums"],
  ["artists", "Manage Artists"],
])("restores the session and loads /admin/%s", async (slug, title) => {
  window.history.replaceState({}, "", "/admin/" + slug);
  render(<App />);
  expect(await screen.findByRole("heading", { name: title, level: 1 }, { timeout: 5000 })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Open admin menu" })).toBeEnabled();
  expect(window.location.pathname).toBe("/admin/" + slug);
});
