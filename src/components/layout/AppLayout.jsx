import React from "react";
import { Outlet } from "react-router-dom";
import AppHeader from "./AppHeader";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="max-w-4xl mx-auto px-4 py-6">
        <Outlet />
      </main>
      <footer className="border-t border-border mt-12 py-8 text-center text-sm text-muted-foreground">
        <p className="mb-2">EncuaTaller — Construye tus herramientas de encuadernación con guías accesibles, costos reales y alternativas DIY</p>
        <p className="mb-4 text-xs text-muted-foreground italic">Dedicado a mi ahijada querida a quien le gusta encuadernar.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <span className="text-xs text-muted-foreground self-center">Más apps:</span>
          <a
            href="https://encuaderna.github.io/encuaderna/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs px-3 inline-flex items-center min-h-[44px] rounded-full border border-border hover:border-primary/40 hover:text-primary transition-colors"
          >
            Encuaderna
          </a>
          <a
            href="https://encuaderna.github.io/imposimple/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs px-3 inline-flex items-center min-h-[44px] rounded-full border border-border hover:border-primary/40 hover:text-primary transition-colors"
          >
            ImpoSimple
          </a>
          <a
            href="https://encuaderna.github.io/taller-apps/encuadernacion/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs px-3 inline-flex items-center min-h-[44px] rounded-full border border-border hover:border-primary/40 hover:text-primary transition-colors"
          >
            Encuadernación Artesanal
          </a>
          <a
            href="https://encuaderna.github.io/taller-apps/cajalibro/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs px-3 inline-flex items-center min-h-[44px] rounded-full border border-border hover:border-primary/40 hover:text-primary transition-colors"
          >
            CajaLibro Fácil
          </a>
        </div>
      </footer>
    </div>
  );
}