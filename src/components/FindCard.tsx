import Image from "next/image";
import type { Find } from "@/data/products";

function money(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

const statusTone: Record<Find["status"], string> = {
  Hot: "text-copper",
  Fresh: "text-mint",
  Quiet: "text-stone",
};

export function FindCard({ find }: { find: Find }) {
  return (
    <a
      href={`#find-${find.id}`}
      className="find-tile group flex flex-col border border-line-soft bg-ink"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-panel">
        <Image
          src={find.image}
          alt={`${find.brand} ${find.name}`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition duration-500 ease-out"
        />
        <span
          className={`absolute left-3 top-3 text-[11px] font-medium uppercase tracking-[0.16em] ${statusTone[find.status]}`}
        >
          {find.status}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-stone">
            {find.brand}
          </p>
          <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg leading-tight tracking-tight text-ivory">
            {find.name}
          </h3>
        </div>
        <div className="mt-auto flex items-baseline justify-between gap-3 border-t border-line-soft pt-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-stone">
              From
            </p>
            <p className="text-base font-semibold text-ivory">{money(find.from)}</p>
          </div>
          <p className="text-xs text-stone">
            Cleared <span className="text-ivory-dim">{money(find.cleared)}</span>
          </p>
        </div>
      </div>
    </a>
  );
}
