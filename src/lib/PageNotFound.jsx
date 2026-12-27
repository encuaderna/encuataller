import { Link } from "react-router-dom";

export default function PageNotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center bg-background text-foreground">
      <h1 className="text-2xl font-bold">No encontramos esta página</h1>
      <p className="text-muted-foreground">Puede que el enlace haya cambiado.</p>
      <Link to="/" className="px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium">Ir al inicio</Link>
    </main>
  );
}
