import { ReactNode, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Upload, Music, ChevronLeft, Disc3, Users, FolderUp, Layers, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { FullPlayer } from "@/components/player/FullPlayer";
import { QueuePanel } from "@/components/player/QueuePanel";
import { MiniPlayer } from "@/components/layout/MiniPlayer";
import { usePlayerStore } from "@/store/playerStore";

import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetDescription } from "@/components/ui/sheet";

const adminLinks = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/upload", label: "Upload Song", icon: Upload },
  { to: "/admin/bulk-upload", label: "Bulk Upload", icon: Layers },
  { to: "/admin/upload-album", label: "Upload Album", icon: FolderUp },
  { to: "/admin/songs", label: "Manage Songs", icon: Music },
  { to: "/admin/albums", label: "Manage Albums", icon: Disc3 },
  { to: "/admin/artists", label: "Manage Artists", icon: Users },
];

function AdminMenu({ onSelect }: { onSelect?: () => void }) {
  return (
    <nav aria-label="Admin sections" className="min-h-0 flex-1 overflow-y-auto p-3 space-y-1">
      {adminLinks.map(({ to, icon: Icon, label }) => (
        <NavLink key={to} to={to} onClick={onSelect}
          className={({ isActive }) => cn(
            "flex items-center gap-3 px-4 min-h-12 rounded-xl text-sm font-semibold transition-colors",
            isActive ? "bg-primary text-primary-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent"
          )}
        >
          <Icon className="size-5" /> {label}
        </NavLink>
      ))}
    </nav>
  );
}

export function AdminLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const currentSong = usePlayerStore((state) => state.currentSong);

  return (
    <div className="flex h-screen supports-[height:100dvh]:h-dvh overflow-hidden pt-[env(safe-area-inset-top)]">
      <aside className="hidden md:flex w-52 lg:w-[240px] shrink-0 flex-col bg-sidebar border-r border-sidebar-border h-full">
        <div className="p-6">
          <h1 className="text-xl font-display font-bold tracking-tight">
            <BrandLogo />
          </h1>
          <p className="text-xs text-muted-foreground mt-1">Admin Panel</p>
        </div>

        <AdminMenu />

        <div className={cn("p-4 border-t border-sidebar-border", currentSong && "mb-20")}>
          <NavLink to="/home" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ChevronLeft className="h-4 w-4" /> Back to App
          </NavLink>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="shrink-0 h-16 border-b border-border bg-sidebar z-30 flex items-center px-4 md:px-6">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button aria-label="Open admin menu" className="md:hidden grid size-11 place-items-center rounded-xl bg-secondary mr-3">
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[min(88vw,320px)] flex flex-col gap-0 bg-sidebar p-0 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
              <div className="p-5">
                <SheetTitle><BrandLogo /> <span className="sr-only">Admin</span></SheetTitle>
                <SheetDescription>Uploads and catalogue management</SheetDescription>
              </div>
              <AdminMenu onSelect={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
          <h2 className="font-display font-bold text-foreground">Admin Panel</h2>
          <NavLink to="/home" className="ml-auto md:hidden flex gap-1 items-center min-h-11 px-2 text-sm text-primary font-bold">
            <ChevronLeft className="size-4" /> App
          </NavLink>
        </header>
        <main className={cn("admin-content flex-1 overflow-y-auto", currentSong ? "pb-[calc(6rem+env(safe-area-inset-bottom))]" : "pb-[env(safe-area-inset-bottom)]")}>
          {children}
        </main>
        <MiniPlayer aboveTabs={false} />
        <FullPlayer />
        <QueuePanel />
      </div>
    </div>
  );
}
