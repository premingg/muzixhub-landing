import { afterEach, it, expect, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Login from "@/pages/Login";

const auth = vi.hoisted(() => ({
  signInWithPassword: vi.fn(async () => ({ data: { user: { id: "account" } }, error: null })),
  signOut: vi.fn(),
}));
const rpc = vi.hoisted(() => vi.fn());
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth, rpc } }));
afterEach(() => { cleanup(); vi.clearAllMocks(); });

it.each([true, false])("checks the account when signing in as admin (allowed=%s)", async allowed => {
  rpc.mockResolvedValue({ data: allowed });
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin/dashboard" element={<h1>Dashboard</h1>} />
      </Routes>
    </MemoryRouter>
  );
  fireEvent.click(screen.getByRole("button", { name: "Admin" }));
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "test@example.test" } });
  fireEvent.change(screen.getByLabelText("Password"), { target: { value: "example" } });
  fireEvent.click(screen.getByRole("button", { name: "Sign in as admin" }));
  if (allowed) {
    expect(await screen.findByText("Dashboard")).toBeInTheDocument();
    expect(auth.signOut).not.toHaveBeenCalled();
  } else {
    expect(await screen.findByRole("button", { name: "Sign in as admin" })).toBeEnabled();
    expect(auth.signOut).toHaveBeenCalledOnce();
  }
  expect(rpc).toHaveBeenCalledWith("has_role", { _user_id: "account", _role: "admin" });
});
