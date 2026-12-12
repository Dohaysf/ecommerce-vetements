import Link from "next/link";
import type { ReactNode } from "react";
import LogoutButton from "@/app/admin/components/LogoutButton";
import { formatPrice } from "@/lib/currency";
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

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F7F1E8] text-[#2A1B20]">
      <div className="mx-auto flex min-h-screen max-w-[1800px]">
        {/* NAVIGATION LATÉRALE */}
        <aside className="relative z-20 flex w-full shrink-0 flex-col border-b border-[#E7DED2] bg-[#FCF8F0] px-5 py-5 shadow-[0_8px_30px_rgba(62,34,43,0.035)] md:sticky md:top-0 md:h-screen md:w-[250px] md:border-b-0 md:border-r md:px-5 md:py-7">
          <div className="flex items-center justify-between gap-4 md:flex-col md:items-stretch">
            <Link href="/admin" className="group flex min-w-0 items-center gap-3">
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

            <div className="hidden border-t border-[#E7DED2] pt-7 md:block">
              <div className="mb-4 flex items-center gap-2 px-2">
                <span className="h-px w-5 bg-[#B8975A]" />
                <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#9A806B]">
                  Gestion de la boutique
                </p>
              </div>
            </div>

            {/* Navigation horizontale sur mobile, verticale sur ordinateur */}
            <nav
              aria-label="Navigation principale"
              className="flex items-center gap-1 overflow-x-auto md:w-full md:flex-col md:items-stretch md:gap-2 md:overflow-visible"
            >
              {navigation.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex min-w-fit items-center gap-3 rounded-2xl border border-transparent px-2.5 py-2 transition-all duration-300 hover:border-[#E7DED2] hover:bg-[#F7F1E8] md:px-3 md:py-3"
                >
                  <NavIcon>{item.icon}</NavIcon>
                  <span className="hidden min-w-0 flex-1 sm:block">
                    <span className="block text-[12px] font-semibold text-[#3D2A30] transition-colors group-hover:text-[#5A1E2E]">
                      {item.label}
                    </span>
                    <span className="mt-0.5 hidden text-[10px] text-[#9A8A7D] md:block">
                      {item.description}
                    </span>
                  </span>
                  <span className="hidden font-[family-name:var(--font-display)] text-[13px] italic text-[#B8975A]/80 md:block">
                    0{index + 1}
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E7DED2] pt-4 md:mt-auto md:block md:pt-6">
            <div className="hidden rounded-2xl border border-[#E7DED2] bg-[#F7F1E8] p-4 md:block">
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
            <div className="shrink-0 md:mt-5">
              <LogoutButton />
            </div>
          </div>
        </aside>

        {/* CONTENU PRINCIPAL */}
        <main className="relative min-w-0 flex-1 px-4 py-5 sm:px-6 sm:py-7 lg:px-9 lg:py-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 -z-0 h-72 w-72 rounded-full bg-[#E8DCCB]/35 blur-3xl"
          />
          <div className="relative z-10 mx-auto w-full max-w-[1450px]">
            {children}
          </div>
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
