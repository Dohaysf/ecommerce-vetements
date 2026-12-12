
"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import LogoutButton from "@/app/admin/components/LogoutButton";

const navigation = [
  {
    href: "/admin",
    label: "Dashboard",
    description: "Vue d'ensemble",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
  },
  {
    href: "/admin/produits",
    label: "Produits",
    description: "Votre collection",
    icon: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="M3 8v9l9 5 9-5V8" />
        <path d="M12 13v9" />
      </>
    ),
  },
  {
    href: "/admin/commandes",
    label: "Commandes",
    description: "Suivi des achats",
    icon: (
      <>
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
  },
];

function BrandSeal() {
  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D8BE82]/80 bg-[#5A1E2E] shadow-[0_5px_14px_rgba(90,30,46,0.18)]">
      <div className="absolute inset-[4px] rounded-full border border-[#D8BE82]/55" />
      <span className="relative font-[family-name:var(--font-display)] text-[15px] italic text-[#F7F1E8]">
        MD
      </span>
    </div>
  );
}

function NavIcon({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1E7D6] text-[#7A2D40] transition-colors duration-300 group-hover:bg-[#5A1E2E] group-hover:text-[#F7F1E8]">
      <svg
        viewBox="0 0 24 24"
        className="h-[19px] w-[19px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </span>
  );
}

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#F7F1E8] text-[#2A1B20]">
      <div className="mx-auto flex min-h-screen max-w-[1800px]">

        {/* FOND SOMBRE SUR MOBILE */}
        {mobileMenuOpen && (
          <button
            type="button"
            aria-label="Fermer le menu"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-[#24151B]/50 backdrop-blur-[2px] md:hidden"
          />
        )}

        {/* BARRE LATÉRALE */}
        <aside
          className={`
            fixed inset-y-0 left-0 z-50 flex h-dvh w-[280px] shrink-0
            flex-col border-r border-[#E7DED2] bg-[#FCF8F0]
            px-5 py-6 shadow-[8px_0_30px_rgba(62,34,43,0.08)]
            transition-transform duration-300 ease-in-out
            md:sticky md:top-0 md:h-screen md:shadow-none
            ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
            ${desktopMenuOpen ? "md:translate-x-0 md:w-[250px]" : "md:hidden"}
          `}
        >
          {/* IDENTITÉ ET BOUTON FERMER */}
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="group flex min-w-0 items-center gap-3"
            >
              <BrandSeal />

              <span className="min-w-0">
                <span className="block font-[family-name:var(--font-display)] text-[21px] italic leading-none text-[#5A1E2E]">
                  Maison Doha
                </span>
                <span className="mt-1.5 block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9A806B]">
                  Espace administration
                </span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Fermer le menu"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E7DED2] text-[#5A1E2E] transition hover:bg-[#F1E7D6] md:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* TITRE DE NAVIGATION */}
          <div className="mt-9 border-t border-[#E7DED2] pt-7">
            <div className="mb-4 flex items-center gap-2 px-2">
              <span className="h-px w-5 bg-[#B8975A]" />
              <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#9A806B]">
                Gestion de la boutique
              </p>
            </div>

            {/* LIENS */}
            <nav
              aria-label="Navigation principale"
              className="flex flex-col gap-2"
            >
              {navigation.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="group flex items-center gap-3 rounded-2xl border border-transparent px-3 py-3 transition-all duration-300 hover:border-[#E7DED2] hover:bg-[#F7F1E8]"
                >
                  <NavIcon>{item.icon}</NavIcon>

                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold text-[#3D2A30] transition-colors group-hover:text-[#5A1E2E]">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-[10px] text-[#9A8A7D]">
                      {item.description}
                    </span>
                  </span>

                  <span className="font-[family-name:var(--font-display)] text-[13px] italic text-[#B8975A]/80">
                    0{index + 1}
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          {/* BAS DE LA SIDEBAR */}
          <div className="mt-auto border-t border-[#E7DED2] pt-6">
            <div className="rounded-2xl border border-[#E7DED2] bg-[#F7F1E8] p-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#8B9A78] shadow-[0_0_0_4px_rgba(139,154,120,0.13)]" />
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#6F765F]">
                  Votre boutique
                </p>
              </div>

              <p className="mt-2 font-[family-name:var(--font-display)] text-[17px] italic text-[#5A1E2E]">
                Toujours avec douceur.
              </p>

              <p className="mt-1 text-[10px] leading-5 text-[#81766D]">
                Gérez votre collection en toute simplicité.
              </p>
            </div>

            <div className="mt-5">
              <LogoutButton />
            </div>
          </div>
        </aside>

        {/* CONTENU PRINCIPAL */}
        <main className="relative min-h-screen min-w-0 flex-1 px-3 py-4 sm:px-6 sm:py-7 lg:px-9 lg:py-9">

          {/* BARRE SUPÉRIEURE */}
          <div className="relative z-20 mb-5 flex items-center justify-between gap-3">

            {/* BOUTON MOBILE */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={mobileMenuOpen}
              className="flex h-11 items-center gap-2 rounded-xl border border-[#E7DED2] bg-[#FCF8F0] px-3 text-[#5A1E2E] shadow-sm transition hover:bg-[#F1E7D6] md:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="text-xs font-semibold">Menu</span>
            </button>

            {/* BOUTON ORDINATEUR */}
            <button
              type="button"
              onClick={() => setDesktopMenuOpen(!desktopMenuOpen)}
              aria-label={
                desktopMenuOpen
                  ? "Masquer la barre latérale"
                  : "Afficher la barre latérale"
              }
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[#E7DED2] bg-[#FCF8F0] text-[#5A1E2E] shadow-sm transition hover:bg-[#F1E7D6] md:flex"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M9 4v16" />
                <path d={desktopMenuOpen ? "m15 9 3 3-3 3" : "m18 9-3 3 3 3"} />
              </svg>
            </button>

            <span className="font-[family-name:var(--font-display)] text-sm italic text-[#9A806B]">
              Espace administration
            </span>
          </div>

          {/* DÉCORATION */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 -z-0 h-72 w-72 rounded-full bg-[#E8DCCB]/35 blur-3xl"
          />

          {/* PAGES */}
          <div className="relative z-10 mx-auto w-full max-w-[1450px]">
            {children}
          </div>

          {/* PIED DE PAGE */}
          <footer className="relative z-10 mx-auto mt-12 flex max-w-[1450px] flex-col items-center justify-between gap-2 border-t border-[#E7DED2] pt-5 text-center sm:flex-row sm:text-left">
            <p className="font-[family-name:var(--font-display)] text-[15px] italic text-[#7A2D40]">
              Maison Doha
            </p>

            <p className="text-[9px] uppercase tracking-[0.16em] text-[#9A8A7D]">
              Espace administration · Avec soin et élégance
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
