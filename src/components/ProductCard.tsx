import type { Product } from "@/lib/products";

function formatMoney(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

export function ProductCard({ product }: { product: Product }) {
  const delta = product.lowestAsk - product.lastSale;
  const up = delta >= 0;

  return (
    <a
      href={`#item-${product.id}`}
      className="product-card group block overflow-hidden rounded-2xl border border-border bg-card"
    >
      <div className="relative aspect-square overflow-hidden bg-card-well">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={`${product.brand} ${product.name}`}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="space-y-1.5 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted">
          {product.brand}
        </p>
        <h3 className="line-clamp-2 text-sm font-medium leading-snug text-text">
          {product.name}
        </h3>
        <p className="text-xs text-muted">{product.condition}</p>
        <div className="flex items-end justify-between gap-2 pt-2">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted">
              Lowest Ask
            </p>
            <p className="text-base font-semibold text-text">
              {formatMoney(product.lowestAsk)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-muted">
              Last {formatMoney(product.lastSale)}
            </p>
            <p
              className={`text-xs font-medium ${up ? "text-emerald-400" : "text-rose-400"}`}
            >
              {up ? "+" : ""}
              {formatMoney(delta)}
            </p>
          </div>
        </div>
      </div>
    </a>
  );
}
