import { motion } from "framer-motion";
import { NavLink, useLocation } from "react-router-dom";
import { Home, Compass, Library, Zap, User, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePlayerStore } from "@/store/playerStore";

import { useAuthStore } from "@/store/authStore";

const tabs = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/playlists", label: "Library", icon: Library },
  { to: "/pulse", label: "Pulse", icon: Zap },
  { to: "/profile", label: "Profile", icon: User },
];

export function BottomNav() {
  const location = useLocation();
  const isAdmin = useAuthStore((state) => state.isAdmin);
  const destinations = isAdmin
    ? [...tabs, { to: "/admin/dashboard", label: "Admin", icon: Shield }]
    : tabs;
  const showFullPlayer = usePlayerStore((state) => state.showFullPlayer);
  if (showFullPlayer) return null;

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background/95 backdrop-blur-xl border-t border-border/50"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-center justify-around h-14">
        {destinations.map((tab) => {
          const isActive = location.pathname === tab.to || location.pathname.startsWith(tab.to + "/");
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              className="relative flex flex-1 flex-col items-center justify-center gap-1 min-w-0 h-full active:scale-95 transition-transform"
            >
              {isActive && (
                <motion.span layoutId="active-tab" className="absolute top-0 h-[3px] w-6 rounded-full bg-primary" />
              )}
              <tab.icon
                className={cn(
                  "h-5 w-5 transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              />
              <span
                className={cn(
                  "text-[10px] font-medium transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                {tab.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
