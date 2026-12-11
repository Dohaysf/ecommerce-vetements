"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCartStore } from "@/app/store/cartStore";
import { formatPrice } from "@/lib/currency";

const DISPLAY = "font-[family-name:var(--font-display)]";
const inputClass =
  "w-full border border-[#D8C39A] bg-[#F7F1E8] px-4 py-3 text-[15px] outline-none transition focus:border-[#5A1E2E]";
const labelClass =
  "mb-1.5 block text-xs uppercase tracking-widest text-[#8A7A7C]";

export default function CheckoutForm() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCartStore();

  const [mounted, setMounted] = useState(false);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  if (done) {
    return (
      <p className="py-20 text-center text-[#6B5A5C]">
        Commande enregistrée, redirection...
      </p>
    );
  }

  if (items.length === 0) {
    return (
      <p className="py-10 text-[#6B5A5C]">
        Votre panier est vide.{" "}
        <Link href="/#collection" className="text-[#7A2D40] underline">
          Découvrir la collection
        </Link>
      </p>
    );
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            variantId: i.variantId,
            quantity: i.quantity,
          })),
          shipping: { address, city, zip, phone },
          paymentMethod: "COD",
        }),
      });

      if (res.status === 401) {
        router.push("/connexion?redirect=/checkout");
        return;
      }

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setDone(true);
        clearCart();
        router.push(`/commande/${data.orderId}`);
        return;
      }

      setError(data.error || "Une erreur est survenue");
    } catch {
      setError("Impossible de joindre le serveur, réessayez");
    }

    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
      <form
        onSubmit={handleSubmit}
        className="space-y-8 border border-[#E3D3B4] bg-[#FCF8F0] p-6 sm:p-8 lg:col-span-3"
      >
        <div className="space-y-5">
          <p className={`${DISPLAY} text-2xl italic text-[#5A1E2E]`}>
            Livraison
          </p>

          <div>
            <label htmlFor="phone" className={labelClass}>
              Téléphone (WhatsApp si possible)
            </label>
            <input
              id="phone"
              type="tel"
              required
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
              placeholder="06 12 34 56 78"
            />
          </div>

          <div>
            <label htmlFor="address" className={labelClass}>
              Adresse complète
            </label>
            <input
              id="address"
              required
              autoComplete="street-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className={inputClass}
              placeholder="Rue, numéro, quartier, étage"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label htmlFor="city" className={labelClass}>
                Ville
              </label>
              <input
                id="city"
                required
                autoComplete="address-level2"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="zip" className={labelClass}>
                Code postal (facultatif)
              </label>
              <input
                id="zip"
                autoComplete="postal-code"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        <div>
          <p className={`${DISPLAY} text-2xl italic text-[#5A1E2E]`}>
            Paiement
          </p>
          <div className="mt-4 flex gap-4 border border-[#B8975A]/70 bg-[#F7F1E8] p-4">
            <span
              aria-hidden="true"
              className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#5A1E2E]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#5A1E2E]" />
            </span>
            <div>
              <p className="font-medium">Paiement à la livraison</p>
              <p className="mt-1 text-sm text-[#6B5A5C]">
                Vous réglez en espèces au livreur, à la réception de votre
                commande. Nous vous contactons par téléphone ou WhatsApp pour
                confirmer la commande avant l&apos;expédition.
              </p>
            </div>
          </div>
        </div>

        {error && (
          <p role="alert" className="text-sm text-[#9B2C2C]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#5A1E2E] py-4 text-[12px] uppercase tracking-[0.2em] text-[#F7F1E8] outline outline-1 -outline-offset-4 outline-[#B8975A]/60 transition hover:bg-[#7A2D40] disabled:opacity-50"
        >
          {loading ? "Enregistrement..." : "Confirmer ma commande"}
        </button>
      </form>

      <div className="h-fit border border-[#E3D3B4] bg-[#FCF8F0] p-6 lg:col-span-2">
        <p className={`${DISPLAY} mb-4 text-2xl italic text-[#5A1E2E]`}>
          Votre commande
        </p>

        <div className="divide-y divide-[#E3D3B4]">
          {items.map((item) => (
            <div
              key={item.variantId}
              className="flex justify-between gap-3 py-3 text-sm"
            >
              <div>
                <p className="font-medium">{item.productName}</p>
                <p className="text-xs text-[#8A7A7C]">
                  Taille {item.size}, {item.color} · × {item.quantity}
                </p>
              </div>
              <p className="shrink-0">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-baseline justify-between border-t border-[#E3D3B4] pt-4">
          <span>À payer à la livraison</span>
          <span className={`${DISPLAY} text-2xl text-[#5A1E2E]`}>
            {formatPrice(totalPrice())}
          </span>
        </div>

        <Link
          href="/panier"
          className="mt-5 block text-center text-sm text-[#6B5A5C] underline decoration-[#B8975A] underline-offset-4 hover:text-[#5A1E2E]"
        >
          Modifier le panier
        </Link>
      </div>
    </div>
  );
}