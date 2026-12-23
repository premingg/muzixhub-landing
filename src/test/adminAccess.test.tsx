import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, act } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import type { User } from "@supabase/supabase-js";
import { useAuthStore } from "@/store/authStore";
import { AdminRoute } from "@/components/auth/AuthProvider";

const rpc = vi.hoisted(() => vi.fn());
vi.mock("@/integrations/supabase/client", () => ({ supabase: { rpc } }));

const admin = { id: "admin-id" } as User;
const account = () => useAuthStore.getState();
function openPanel() {
  return render(
    <MemoryRouter initialEntries={["/admin/songs"]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/admin/songs" element={<AdminRoute>Song tools</AdminRoute>} />
        <Route path="/login" element={<p>Sign in</p>} />
        <Route path="/home" element={<p>Home</p>} />
      </Routes>
    </MemoryRouter>
  );
}

beforeEach(() => {
  rpc.mockReset();
  useAuthStore.setState(useAuthStore.getInitialState());
  account().setLoading(false);
});
afterEach(cleanup);

describe("Admin access", () => {
  it("sends visitors to login", () => {
    openPanel();
    expect(screen.getByText("Sign in")).toBeInTheDocument();
  });

  it("keeps a deep link while the role is pending and then renders the requested page", async () => {
    account().setUser(admin);
    openPanel();
    expect(screen.queryByText("Home")).toBeNull();
    expect(screen.queryByText("Song tools")).toBeNull();
    rpc.mockResolvedValue({ data: true });
    await act(() => account().checkAdmin(admin.id));
    expect(rpc).toHaveBeenCalledWith("has_role", { _role: "admin", _user_id: admin.id });
    expect(screen.getByText("Song tools")).toBeInTheDocument();
  });

  it.each([{ data: false }, { data: null, error: "Offline" }])("denies unverified roles %j", async (result) => {
    account().setUser(admin);
    rpc.mockResolvedValue(result);
    await account().checkAdmin(admin.id);
    openPanel();
    expect(screen.getByText("Home")).toBeInTheDocument();
  });

  it("discards a stale admin result after account switch", async () => {
    account().setUser(admin);
    rpc.mockResolvedValue({ data: true });
    const previous = account().checkAdmin(admin.id);
    account().setUser({ id: "listener" } as User);
    await previous;
    expect(account().isAdmin).toBe(false);
    expect(account().rolePending).toBe(true);
  });
});
