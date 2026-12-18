import { sql } from "@/lib/db";

export type Purchase = {
  id: string;
  productName: string;
  brand: string;
  imageUrl: string;
  amountCents: number;
  status: string;
  purchasedAt: string;
};

export type PaymentMethod = {
  id: string;
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
  isDefault: boolean;
};

export async function listPurchases(email: string): Promise<Purchase[]> {
  const rows = await sql<{
    id: string;
    product_name: string;
    brand: string;
    image_url: string;
    amount_cents: number;
    status: string;
    purchased_at: string | Date;
  }>(
    `select id, product_name, brand, image_url, amount_cents, status, purchased_at
     from purchases
     where email = $1
     order by purchased_at desc`,
    [email.trim().toLowerCase()],
  );
  return rows.map((row) => ({
    id: row.id,
    productName: row.product_name,
    brand: row.brand,
    imageUrl: row.image_url,
    amountCents: Number(row.amount_cents),
    status: row.status,
    purchasedAt: new Date(row.purchased_at).toISOString(),
  }));
}

export async function listPaymentMethods(
  email: string,
): Promise<PaymentMethod[]> {
  const rows = await sql<{
    id: string;
    brand: string;
    last4: string;
    exp_month: number;
    exp_year: number;
    is_default: boolean;
  }>(
    `select id, brand, last4, exp_month, exp_year, is_default
     from payment_methods
     where email = $1
     order by is_default desc, created_at desc`,
    [email.trim().toLowerCase()],
  );
  return rows.map((row) => ({
    id: row.id,
    brand: row.brand,
    last4: row.last4,
    expMonth: Number(row.exp_month),
    expYear: Number(row.exp_year),
    isDefault: Boolean(row.is_default),
  }));
}
