"use client";

import { useState } from "react";

export default function Home() {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);

    setTimeout(() => {
      setDownloading(false);
    }, 1800);
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#eefaff] px-6 text-slate-800">
      {/* Ambient water reflections */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-cyan-200/30 blur-3xl" />
        <div className="absolute -bottom-40 -right-24 h-[32rem] w-[32rem] rounded-full bg-sky-300/20 blur-3xl" />

        <div className="absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />

        <div className="absolute bottom-16 left-1/2 h-px w-[80%] max-w-3xl -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-200/70 to-transparent" />
      </div>

      {/* Main content */}
      <section className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        {/* Logo */}
        <div className="mb-8 animate-[fadeIn_0.8s_ease-out_both]">
          <div className="relative flex h-24 w-24 items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-cyan-300/20 blur-xl" />

            <div className="relative flex h-20 w-20 items-center justify-center rounded-[42%_58%_55%_45%/45%_45%_55%_55%] bg-gradient-to-br from-sky-300 via-cyan-400 to-blue-500 shadow-[0_15px_40px_rgba(14,165,233,0.25)] rotate-[-8deg]">
              <div className="absolute left-5 top-4 h-5 w-8 rounded-full bg-white/40 blur-[2px]" />

              <svg
                viewBox="0 0 32 32"
                className="h-9 w-9 rotate-[8deg] text-white"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M16 4C16 4 8 13.5 8 19.5C8 24.2 11.6 28 16 28C20.4 28 24 24.2 24 19.5C24 13.5 16 4 16 4Z"
                  fill="currentColor"
                  fillOpacity="0.95"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Brand */}
        <div className="animate-[fadeIn_0.8s_0.12s_ease-out_both]">
          <h1 className="text-5xl font-semibold tracking-tight text-slate-800 sm:text-6xl">
            Agua<span className="text-sky-500">Distri</span>
          </h1>

          <div className="mt-3 flex items-center justify-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-sky-500/80">
            <span className="h-px w-8 bg-sky-300" />
            Aplicación de gestión
            <span className="h-px w-8 bg-sky-300" />
          </div>
        </div>

        {/* Description */}
        <p className="mt-8 max-w-md animate-[fadeIn_0.8s_0.24s_ease-out_both] text-base leading-7 text-slate-500 sm:text-lg">
          Una herramienta simple para gestionar pedidos y entregas de tu
          distribuidora de agua desde cualquier lugar.
        </p>

        {/* Download */}
        <div className="mt-10 animate-[fadeIn_0.8s_0.36s_ease-out_both]">
          <a
            href="/downloads/aguadistri.apk"
            download
            onClick={handleDownload}
            className="group relative flex h-14 min-w-56 items-center justify-center gap-3 overflow-hidden rounded-full bg-sky-500 px-7 font-semibold text-white shadow-[0_12px_30px_rgba(14,165,233,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-600 hover:shadow-[0_16px_35px_rgba(14,165,233,0.3)] active:translate-y-0 active:scale-[0.97]"
          >
            {/* Button reflection */}
            <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />

            {/* Click ripple */}
            {downloading && (
              <span className="absolute inset-0 animate-[ripple_0.8s_ease-out] rounded-full border-2 border-white/60" />
            )}

            <svg
              viewBox="0 0 24 24"
              className={`relative h-5 w-5 transition-transform duration-300 ${
                downloading
                  ? "translate-y-1"
                  : "group-hover:translate-y-0.5"
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"
              />
            </svg>

            <span className="relative">
              {downloading ? "Descargando..." : "Descargar APK"}
            </span>
          </a>

          <p className="mt-4 text-xs text-slate-400">
            Android · Aplicación oficial de AguaDistri
          </p>
        </div>
      </section>

      {/* Bottom wave */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 opacity-60">
        <svg
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M0 120C180 60 300 160 500 105C700 50 800 125 1000 95C1200 65 1300 110 1440 70V180H0Z"
            fill="white"
            fillOpacity="0.7"
          />
        </svg>
      </div>

      <footer className="absolute bottom-5 z-10 text-xs text-slate-400">
        © {new Date().getFullYear()} AguaDistri
      </footer>
    </main>
  );
}