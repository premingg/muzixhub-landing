import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { cleanup, render, screen, within, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { BottomNav } from "@/components/layout/BottomNav";
import { useAuthStore } from "@/store/authStore";
import { usePlayerStore } from "@/store/playerStore";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
vi.mock("@/components/layout/MiniPlayer", () => ({ MiniPlayer: () => null }));
vi.mock("@/components/player/FullPlayer", () => ({ FullPlayer: () => null }));
vi.mock("@/components/player/QueuePanel", () => ({ QueuePanel: () => null }));

function CurrentPath() {
  return <p>{useLocation().pathname}</p>;
}

function mount(child: React.ReactNode) {
  return render(
    <MemoryRouter initialEntries={["/home"]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      {child}
      <CurrentPath />
    </MemoryRouter>
  );
}

beforeEach(() => {
  useAuthStore.setState(useAuthStore.getInitialState());
  usePlayerStore.setState(usePlayerStore.getInitialState());
});
afterEach(cleanup);

it("preserves all five listener tabs without admin access", () => {
  mount(<BottomNav />);
  expect(screen.getAllByRole("link").map(el => el.textContent)).toEqual(["Home", "Explore", "Library", "Pulse", "Profile"]);
});

it("adds the dashboard link for admins", () => {
  useAuthStore.setState({ isAdmin: true });
  mount(<BottomNav />);
  fireEvent.click(screen.getByRole("link", { name: "Admin" }));
  expect(screen.getByText("/admin/dashboard")).toBeInTheDocument();
});

it("keeps the full player unobstructed", () => {
  usePlayerStore.setState({ showFullPlayer: true });
  mount(<BottomNav />);
  expect(screen.queryByRole("navigation")).toBeNull();
});

it("opens every desktop tool from the mobile drawer and dismisses on navigation", async () => {
  mount(<AdminLayout>Panel</AdminLayout>);
  const routes = ["dashboard", "upload", "bulk-upload", "upload-album", "songs", "albums", "artists"];
  const hrefs = routes.map(route => "/admin/" + route);
  const desktop = screen.getByRole("navigation", { name: "Admin sections" });
  expect(within(desktop).getAllByRole("link").map(link => link.getAttribute("href"))).toEqual(hrefs);
  fireEvent.click(screen.getByRole("button", { name: "Open admin menu" }));
  const drawer = within(await screen.findByRole("dialog"));
  expect(drawer.getAllByRole("link").map(link => link.getAttribute("href"))).toEqual(hrefs);
  fireEvent.click(drawer.getByRole("link", { name: "Upload Album" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(screen.getByText("/admin/upload-album")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: "App" }));
  expect(screen.getByText("/home")).toBeInTheDocument();
});
