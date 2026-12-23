import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render, fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HomeFeature } from "@/components/HomeFeature";
import { AlbumCarousel3D } from "@/components/AlbumCarousel3D";
import { usePlayerStore, type Song } from "@/store/playerStore";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

afterEach(() => {
  cleanup();
  usePlayerStore.setState(usePlayerStore.getInitialState());
});

it("does not start a song on render or hover and passes the selected queue on click", () => {
  const songs = [{ id: "a" }, { id: "b" }] as Song[];
  const playSong = vi.fn();
  usePlayerStore.setState({ playSong });
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><HomeFeature songs={songs} /></MemoryRouter>);
  const pick = screen.getByRole("button", { name: "Surprise me" });
  fireEvent.mouseOver(pick);
  expect(playSong).not.toHaveBeenCalled();
  fireEvent.click(pick);
  expect(playSong).toHaveBeenCalledTimes(1);
  expect(songs).toContain(playSong.mock.calls[0][0]);
  expect(playSong.mock.calls[0][1]).toBe(songs);
});

it("keeps Explore reachable when the catalogue is empty", () => {
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><HomeFeature songs={[]} /></MemoryRouter>);
  expect(screen.queryByRole("button")).toBeNull();
  expect(screen.getByRole("link", { name: "Explore" })).toHaveAttribute("href", "/explore");
});

it("renders a single available album only once", () => {
  const album = { id: "123", name: "One", cover_image_url: null, songCount: 1 };
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><AlbumCarousel3D albums={[album]} /></MemoryRouter>);
  expect(screen.getAllByRole("button")).toHaveLength(1);
  expect(screen.getByRole("button", { name: "Open One" })).toBeInTheDocument();
});
