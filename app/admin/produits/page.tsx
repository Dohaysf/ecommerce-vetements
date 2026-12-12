
import { prisma } from "@/lib/prisma";
import { withRetry } from "@/lib/retry";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await withRetry(() =>
    prisma.product.findMany({
      include: {
        category: true,
        variants: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    })
  );

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) =>
      total +
      product.variants.reduce((sum, variant) => sum + variant.stock, 0),
    0
  );

  const lowStockProducts = products.filter((product) => {
    const stock = product.variants.reduce(
      (sum, variant) => sum + variant.stock,
      0
    );

    return stock < 5;
  }).length;

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[#B8975A]">
            Boutique · Administration
          </p>

          <h1 className="font-serif text-3xl text-[#5A1E2E] sm:text-4xl">
            Nos produits
          </h1>

          <p className="mt-2 text-sm text-[#806F68]">
            Gérez votre catalogue et suivez vos stocks.
          </p>
        </div>

        <Link
          href="/admin/produits/nouveau"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#5A1E2E] px-5 py-3 text-sm text-white transition hover:bg-[#7A2D40]"
        >
          <span className="text-lg leading-none">+</span>
          Ajouter un produit
        </Link>
      </header>

      {/* Indicateurs */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E8DED2] bg-[#FCFAF6] p-5">
          <p className="text-sm text-[#806F68]">
            Produits au catalogue
          </p>
          <p className="mt-3 font-serif text-3xl text-[#5A1E2E]">
            {totalProducts.toString().padStart(2, "0")}
          </p>
          <p className="mt-1 text-xs text-[#A2948C]">
            Références enregistrées
          </p>
        </div>

        <div className="rounded-xl border border-[#E8DED2] bg-[#FCFAF6] p-5">
          <p className="text-sm text-[#806F68]">
            Stock disponible
          </p>
          <p className="mt-3 font-serif text-3xl text-[#5A1E2E]">
            {totalStock.toLocaleString("fr-FR")}
          </p>
          <p className="mt-1 text-xs text-[#A2948C]">
            Unités toutes variantes confondues
          </p>
        </div>

        <div className="rounded-xl border border-[#E8DED2] bg-[#FCFAF6] p-5">
          <p className="text-sm text-[#806F68]">
            Stocks faibles
          </p>
          <p className="mt-3 font-serif text-3xl text-[#B07836]">
            {lowStockProducts.toString().padStart(2, "0")}
          </p>
          <p className="mt-1 text-xs text-[#A2948C]">
            Produits avec moins de 5 unités
          </p>
        </div>
      </section>

      {/* Catalogue */}
      <section className="overflow-hidden rounded-xl border border-[#E8DED2] bg-[#FCFAF6]">
        <div className="flex flex-col gap-2 border-b border-[#E8DED2] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-serif text-2xl text-[#5A1E2E]">
              Catalogue
            </h2>
            <p className="mt-1 text-xs text-[#94847B]">
              Les produits les plus récemment ajoutés apparaissent en premier.
            </p>
          </div>

          <span className="self-start rounded-full bg-[#F1E7D6] px-3 py-1.5 text-xs text-[#5A1E2E]">
            {totalProducts} produit{totalProducts !== 1 ? "s" : ""}
          </span>
        </div>

        {products.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F1E7D6] text-xl text-[#5A1E2E]">
              +
            </div>

            <h3 className="mt-4 font-serif text-xl text-[#5A1E2E]">
              Votre catalogue est encore vide
            </h3>

            <p className="mt-2 text-sm text-[#806F68]">
              Ajoutez votre premier produit pour commencer.
            </p>

            <Link
              href="/admin/produits/nouveau"
              className="mt-5 inline-flex rounded-lg bg-[#5A1E2E] px-5 py-3 text-sm text-white transition hover:bg-[#7A2D40]"
            >
              Créer un produit
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#E8DED2] bg-[#F7F1E8] text-[11px] uppercase tracking-wider text-[#806F68]">
                  <th className="px-6 py-4 font-medium">Produit</th>
                  <th className="px-6 py-4 font-medium">Catégorie</th>
                  <th className="px-6 py-4 font-medium">Prix</th>
                  <th className="px-6 py-4 font-medium">Stock total</th>
                  <th className="px-6 py-4 font-medium">Variantes</th>
                  <th className="px-6 py-4 text-right font-medium">Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => {
                  const stock = product.variants.reduce(
                    (sum, variant) => sum + variant.stock,
                    0
                  );

                  const isOutOfStock = stock === 0;
                  const isLowStock = stock > 0 && stock < 5;

                  return (
                    <tr
                      key={product.id}
                      className="border-b border-[#EEE7DE] transition-colors hover:bg-[#F7F1E8] last:border-0"
                    >
                      <td className="px-6 py-5">
                        <p className="font-medium text-[#2A1B20]">
                          {product.name}
                        </p>
                        <p className="mt-1 text-xs text-[#A2948C]">
                          Réf. {product.id}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <span className="rounded-full bg-[#F1E7D6] px-3 py-1.5 text-xs text-[#6E5148]">
                          {product.category.name}
                        </span>
                      </td>

                      <td className="px-6 py-5 font-medium text-[#2A1B20]">
                        {Number(product.price).toLocaleString("fr-FR", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}{" "}
                        €
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${
                            isOutOfStock
                              ? "bg-[#FBE8E7] text-[#A63838]"
                              : isLowStock
                                ? "bg-[#FBF0DF] text-[#9A652B]"
                                : "bg-[#EAF0E8] text-[#55734F]"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isOutOfStock
                                ? "bg-[#A63838]"
                                : isLowStock
                                  ? "bg-[#9A652B]"
                                  : "bg-[#55734F]"
                            }`}
                          />
                          {stock} unité{stock !== 1 ? "s" : ""}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-[#806F68]">
                        {product.variants.length}
                      </td>

                      <td className="px-6 py-5 text-right">
                        <Link
                          href={`/admin/produits/${product.id}`}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#DCCFC0] px-4 py-2 text-xs font-medium text-[#5A1E2E] transition hover:border-[#5A1E2E] hover:bg-[#F1E7D6]"
                        >
                          Modifier
                          <span aria-hidden="true">→</span>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-[#E8DED2] px-5 py-4 sm:px-6">
          <p className="text-xs text-[#A2948C]">
            Douceur &amp; Élégance · Gestion du catalogue
          </p>
        </div>
      </section>
    </div>
  );
}
