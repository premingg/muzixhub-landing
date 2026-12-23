import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, ProtectedRoute, AdminRoute } from "@/components/auth/AuthProvider";
import { AppLayout } from "@/components/layout/AppLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";
import Index from "./pages/Index";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

const HomePage = lazy(() => import("./pages/HomePage"));
const Explore = lazy(() => import("./pages/Explore"));
const Pulse = lazy(() => import("./pages/Pulse"));
const Profile = lazy(() => import("./pages/Profile"));
const Signup = lazy(() => import("./pages/Signup"));
const Playlists = lazy(() => import("./pages/Playlists"));
const AlbumView = lazy(() => import("./pages/AlbumView"));
const PublicSongPage = lazy(() => import("./pages/PublicSongPage"));
const PublicPlaylistPage = lazy(() => import("./pages/PublicPlaylistPage"));
const PublicArtistPage = lazy(() => import("./pages/PublicArtistPage"));
const MoodPlaylist = lazy(() => import("./pages/MoodPlaylist"));
const SearchResults = lazy(() => import("./pages/SearchResults"));

const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminUpload = lazy(() => import("./pages/admin/AdminUpload"));
const AdminBulkUpload = lazy(() => import("./pages/admin/AdminBulkUpload"));
const AdminSongs = lazy(() => import("./pages/admin/AdminSongs"));
const AdminAlbums = lazy(() => import("./pages/admin/AdminAlbums"));
const AdminAlbumUpload = lazy(() => import("./pages/admin/AdminAlbumUpload"));
const AdminArtists = lazy(() => import("./pages/admin/AdminArtists"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Suspense fallback={<div role="status" className="grid min-h-dvh place-items-center text-primary">Loading MuzixHub…</div>}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              {/* Public shareable pages */}
              <Route path="/song/:id" element={<AppLayout><PublicSongPage /></AppLayout>} />
              <Route path="/playlist/:id" element={<AppLayout><PublicPlaylistPage /></AppLayout>} />
              <Route path="/artist/:id" element={<AppLayout><PublicArtistPage /></AppLayout>} />
              {/* Protected routes */}
              <Route path="/home" element={<ProtectedRoute><AppLayout><HomePage /></AppLayout></ProtectedRoute>} />
              <Route path="/explore" element={<ProtectedRoute><AppLayout><Explore /></AppLayout></ProtectedRoute>} />
              <Route path="/search" element={<ProtectedRoute><AppLayout><SearchResults /></AppLayout></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><AppLayout><Profile /></AppLayout></ProtectedRoute>} />
              <Route path="/playlists" element={<ProtectedRoute><AppLayout><Playlists /></AppLayout></ProtectedRoute>} />
              <Route path="/pulse" element={<ProtectedRoute><AppLayout><Pulse /></AppLayout></ProtectedRoute>} />
              <Route path="/mood/:moodId" element={<ProtectedRoute><AppLayout><MoodPlaylist /></AppLayout></ProtectedRoute>} />
              <Route path="/album/:albumName" element={<ProtectedRoute><AppLayout><AlbumView /></AppLayout></ProtectedRoute>} />
              {/* Admin routes */}
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="/admin/dashboard" element={<AdminRoute><AdminLayout><AdminDashboard /></AdminLayout></AdminRoute>} />
              <Route path="/admin/upload" element={<AdminRoute><AdminLayout><AdminUpload /></AdminLayout></AdminRoute>} />
              <Route path="/admin/bulk-upload" element={<AdminRoute><AdminLayout><AdminBulkUpload /></AdminLayout></AdminRoute>} />
              <Route path="/admin/upload-album" element={<AdminRoute><AdminLayout><AdminAlbumUpload /></AdminLayout></AdminRoute>} />
              <Route path="/admin/songs" element={<AdminRoute><AdminLayout><AdminSongs /></AdminLayout></AdminRoute>} />
              <Route path="/admin/albums" element={<AdminRoute><AdminLayout><AdminAlbums /></AdminLayout></AdminRoute>} />
              <Route path="/admin/artists" element={<AdminRoute><AdminLayout><AdminArtists /></AdminLayout></AdminRoute>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
