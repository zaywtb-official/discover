"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/products";

const categoryOptions = [
  "Sneakers",
  "Apparel",
  "Accessories",
  "Collectibles",
  "Deals",
];

type Draft = {
  brand: string;
  name: string;
  imageUrl: string;
  lowestAsk: string;
  lastSale: string;
  condition: string;
  category: string;
};

const emptyDraft = (): Draft => ({
  brand: "",
  name: "",
  imageUrl: "",
  lowestAsk: "",
  lastSale: "",
  condition: "New",
  category: "Sneakers",
});

function toDraft(product: Product): Draft {
  return {
    brand: product.brand,
    name: product.name,
    imageUrl: product.imageUrl,
    lowestAsk: String(product.lowestAsk),
    lastSale: String(product.lastSale),
    condition: product.condition,
    category: product.category,
  };
}

export function AdminDashboard({
  initialProducts,
}: {
  initialProducts: Product[];
}) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [draft, setDraft] = useState<Draft>(emptyDraft());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const title = useMemo(
    () => (editingId ? "Edit listing" : "Add listing"),
    [editingId],
  );

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/");
    router.refresh();
  }

  function startEdit(product: Product) {
    setEditingId(product.id);
    setDraft(toDraft(product));
    setError("");
  }

  function resetForm() {
    setEditingId(null);
    setDraft(emptyDraft());
    setError("");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const payload = {
      brand: draft.brand,
      name: draft.name,
      imageUrl: draft.imageUrl,
      lowestAsk: Number(draft.lowestAsk),
      lastSale: Number(draft.lastSale),
      condition: draft.condition,
      category: draft.category,
    };

    try {
      const res = await fetch(
        editingId
          ? `/api/admin/products/${editingId}`
          : "/api/admin/products",
        {
          method: editingId ? "PUT" : "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Save failed");
        setPending(false);
        return;
      }
      if (editingId) {
        setProducts((prev) =>
          prev.map((p) => (p.id === editingId ? data.product : p)),
        );
      } else {
        setProducts((prev) => [data.product, ...prev]);
      }
      resetForm();
      router.refresh();
    } catch {
      setError("Save failed");
    } finally {
      setPending(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Remove this listing from the market?")) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (!res.ok) {
      setError("Could not delete");
      return;
    }
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (editingId === id) resetForm();
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-5 py-10 md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted">Discover admin</p>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Manage listings
          </h1>
        </div>
        <div className="flex gap-3">
          <a href="/account" className="text-sm text-body hover:text-white">
            Account
          </a>
          <a href="/" className="text-sm text-body hover:text-white">
            View site
          </a>
          <button
            type="button"
            onClick={logout}
            className="text-sm text-body hover:text-white"
          >
            Sign out
          </button>
        </div>
      </div>

      <form
        onSubmit={onSubmit}
        className="grid gap-4 rounded-2xl border border-border bg-card p-6 md:grid-cols-2"
      >
        <h2 className="md:col-span-2 text-lg font-semibold text-white">
          {title}
        </h2>
        {(
          [
            ["brand", "Brand"],
            ["name", "Name"],
            ["imageUrl", "Image URL"],
            ["lowestAsk", "Lowest ask ($)"],
            ["lastSale", "Last sale ($)"],
            ["condition", "Condition"],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="block text-sm text-body">
            {label}
            <input
              required
              value={draft[key]}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, [key]: e.target.value }))
              }
              className="mt-2 w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm text-text outline-none focus:border-accent"
            />
          </label>
        ))}
        <label className="block text-sm text-body">
          Category
          <select
            value={draft.category}
            onChange={(e) =>
              setDraft((prev) => ({ ...prev, category: e.target.value }))
            }
            className="mt-2 w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm text-text outline-none focus:border-accent"
          >
            {categoryOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        {error ? (
          <p className="md:col-span-2 text-sm text-rose-400">{error}</p>
        ) : null}
        <div className="md:col-span-2 flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={pending}
            className="btn-accent inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-semibold disabled:opacity-60"
          >
            {pending ? "Saving…" : editingId ? "Update listing" : "Add listing"}
          </button>
          {editingId ? (
            <button
              type="button"
              onClick={resetForm}
              className="h-11 rounded-xl border border-border px-5 text-sm text-body"
            >
              Cancel
            </button>
          ) : null}
        </div>
      </form>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-white">
          Live on the market ({products.length})
        </h2>
        {products.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border px-5 py-10 text-sm text-muted">
            No products yet. Add your first real listing above.
          </p>
        ) : (
          <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
            {products.map((product) => (
              <li
                key={product.id}
                className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.imageUrl}
                  alt=""
                  className="h-20 w-20 rounded-xl object-cover bg-card-well"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-wide text-muted">
                    {product.brand} · {product.category}
                  </p>
                  <p className="truncate font-medium text-white">
                    {product.name}
                  </p>
                  <p className="text-sm text-body">
                    Ask ${product.lowestAsk} · Last ${product.lastSale}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => startEdit(product)}
                    className="text-sm text-body hover:text-white"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(product.id)}
                    className="text-sm text-rose-400 hover:text-rose-300"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
