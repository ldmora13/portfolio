import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 | Luis David Mora",
  description: "La página que buscas no existe o cambió de dirección.",
};

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col bg-background text-foreground">
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-foreground/10 px-6 sm:px-10">
        <Link
          href="/"
          className="font-mono text-[10px] tracking-[0.16em] transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current sm:text-xs"
        >
          MORA / PORTFOLIO
        </Link>
        <span className="font-mono text-[10px] tracking-[0.16em] text-foreground/50 sm:text-xs">
          ERROR 404
        </span>
      </header>

      <section className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="not-found-enter">
          <p className="mb-5 font-mono text-[10px] tracking-[0.2em] text-foreground/55 sm:text-xs">
            RUTA NO ENCONTRADA
          </p>
          <p
            aria-hidden="true"
            className="font-mono text-[clamp(7.5rem,19vw,14rem)] leading-[0.8] tracking-[0.02em]"
          >
            404
          </p>
          <h1 className="mt-8 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-4xl">
            Esta ruta no existe.
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-foreground/65 sm:text-base">
            Puede que la dirección haya cambiado o que el enlace esté incompleto.
          </p>
          <nav aria-label="Opciones para continuar" className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center border border-foreground bg-foreground px-5 text-sm font-medium text-background transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              Volver al inicio
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center border border-foreground/20 px-5 text-sm font-medium transition-colors hover:border-foreground/50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              Ir a contacto
            </Link>
          </nav>
        </div>

        <aside
          aria-label="Comando para iniciar el servidor de desarrollo"
          className="not-found-enter not-found-enter-delay border border-foreground/15"
        >
          <div className="flex items-center justify-between border-b border-foreground/15 px-4 py-3 font-mono text-[10px] tracking-[0.12em] text-foreground/55 sm:px-5">
            <span>~/portfolio</span>
            <span>TERMINAL</span>
          </div>
          <div className="px-4 py-6 font-mono text-xs leading-7 sm:px-5 sm:py-8 sm:text-sm">
            <p>
              <span className="mr-3 text-foreground/45" aria-hidden="true">
                $
              </span>
              <code>npm run dev</code>
            </p>
            <p className="text-foreground/55">
              <span className="mr-3" aria-hidden="true">
                &gt;
              </span>
              next dev
              <span
                aria-hidden="true"
                className="not-found-cursor ml-1 inline-block h-4 w-2 translate-y-[3px] bg-amber-600 dark:bg-amber-400"
              />
            </p>
          </div>
        </aside>
      </section>

      <footer className="flex min-h-14 shrink-0 items-center border-t border-foreground/10 px-6 font-mono text-[9px] tracking-[0.14em] text-foreground/45 sm:px-10">
        LUIS DAVID MORA
      </footer>
    </main>
  );
}
