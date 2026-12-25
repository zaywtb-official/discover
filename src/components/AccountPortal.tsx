import type { PaymentMethod, Purchase } from "@/lib/account";
import type { SessionUser } from "@/lib/auth-types";

function money(cents: number) {
  return `$${(cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function AccountPortal({
  user,
  purchases,
  paymentMethods,
}: {
  user: SessionUser;
  purchases: Purchase[];
  paymentMethods: PaymentMethod[];
}) {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-36 md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">Account portal</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {user.name}
          </h1>
          <p className="mt-2 text-sm text-body">{user.email}</p>
        </div>
        {user.isAdmin ? (
          <a
            href="/admin"
            className="btn-accent inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-semibold"
          >
            Open admin panel
          </a>
        ) : null}
      </div>

      <section id="status" className="mt-10 rounded-2xl border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-white">Account status</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted">Status</dt>
            <dd className="mt-1 text-sm text-white">{user.status}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted">Role</dt>
            <dd className="mt-1 text-sm text-white">
              {user.isAdmin ? "Administrator" : "Buyer"}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted">Email</dt>
            <dd className="mt-1 truncate text-sm text-white">{user.email}</dd>
          </div>
        </dl>
      </section>

      <section id="purchases" className="mt-8 rounded-2xl border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-white">Previous purchases</h2>
        {purchases.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            No purchases yet. When you buy a pair, it shows up here.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-border">
            {purchases.map((purchase) => (
              <li
                key={purchase.id}
                className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div className="size-14 overflow-hidden rounded-xl bg-card-well">
                  {purchase.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={purchase.imageUrl}
                      alt=""
                      className="size-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white">
                    {purchase.productName}
                  </p>
                  <p className="text-xs text-muted">
                    {purchase.brand} · {purchase.status}
                  </p>
                </div>
                <p className="text-sm text-white">
                  {money(purchase.amountCents)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="payment" className="mt-8 rounded-2xl border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-white">Credit card on file</h2>
        {paymentMethods.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            No card saved yet. Cards are stored securely when checkout is
            connected — we never keep full card numbers here.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {paymentMethods.map((card) => (
              <li
                key={card.id}
                className="flex items-center justify-between rounded-xl border border-border bg-bg px-4 py-3"
              >
                <div>
                  <p className="text-sm text-white">
                    {card.brand} ···· {card.last4}
                    {card.isDefault ? (
                      <span className="ml-2 text-xs text-accent-top">Default</span>
                    ) : null}
                  </p>
                  <p className="text-xs text-muted">
                    Expires {card.expMonth}/{card.expYear}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
