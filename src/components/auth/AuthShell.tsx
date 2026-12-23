import type { ReactNode } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import "./auth.css";

export function AuthShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="auth-shell">
      <div aria-hidden="true" className="auth-stage">
        <img src="/afterhours.jpg" alt="" />
        <div className="auth-copy">PLAY IT<strong>LOUD.</strong></div>
      </div>
      <div className="auth-panel">
        <BrandLogo className="text-2xl" />
        <div className="auth-heading">
          <h1>{title}</h1>
        </div>
        {children}
      </div>
    </main>
  );
}
