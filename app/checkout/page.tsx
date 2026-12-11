import { redirect } from "next/navigation";
import Link from "next/link";
import CheckoutForm from "@/app/components/CheckoutForm";
import { getClientSession } from "@/lib/clientSession";

export default async function CheckoutPage() {
  const session = await getClientSession();
  if (!session) redirect("/connexion?redirect=/checkout");

  return (
    <main className="min-h-screen bg-[#F7F1E8] px-6 py-12 text-[#2A1B20] sm:px-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/panier"
          className="text-sm text-[#6B5A5C] hover:text-[#5A1E2E]"
        >
          ← Retour au panier
        </Link>

        <h1 className="mb-10 mt-6 font-[family-name:var(--font-display)] text-4xl italic text-[#5A1E2E] sm:text-5xl">
          Finaliser ma commande
        </h1>

        <CheckoutForm />
      </div>
    </main>
  );
}