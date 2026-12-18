import { sql } from "@/lib/db";

export type Product = {
  id: string;
  brand: string;
  name: string;
  imageUrl: string;
  lowestAsk: number;
  lastSale: number;
  condition: string;
  category: string;
  createdAt: string;
  updatedAt: string;
};

type ProductRow = {
  id: string;
  brand: string;
  name: string;
  image_url: string;
  lowest_ask: number;
  last_sale: number;
  condition: string;
  category: string;
  created_at: string | Date;
  updated_at: string | Date;
};

export const categories = [
  "All",
  "Sneakers",
  "Apparel",
  "Accessories",
  "Collectibles",
  "Deals",
] as const;

function mapProduct(row: ProductRow): Product {
  return {
    id: row.id,
    brand: row.brand,
    name: row.name,
    imageUrl: row.image_url,
    lowestAsk: Number(row.lowest_ask),
    lastSale: Number(row.last_sale),
    condition: row.condition,
    category: row.category,
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
}

export async function listProducts(): Promise<Product[]> {
  const rows = await sql<ProductRow>(
    `select id, brand, name, image_url, lowest_ask, last_sale, condition, category, created_at, updated_at
     from products
     order by created_at desc`,
  );
  return rows.map(mapProduct);
}

export async function getProduct(id: string): Promise<Product | null> {
  const rows = await sql<ProductRow>(
    `select id, brand, name, image_url, lowest_ask, last_sale, condition, category, created_at, updated_at
     from products where id = $1`,
    [id],
  );
  return rows[0] ? mapProduct(rows[0]) : null;
}

export type ProductInput = {
  brand: string;
  name: string;
  imageUrl: string;
  lowestAsk: number;
  lastSale: number;
  condition: string;
  category: string;
};

function normalizeInput(input: ProductInput): ProductInput {
  const brand = input.brand.trim();
  const name = input.name.trim();
  const imageUrl = input.imageUrl.trim();
  const condition = input.condition.trim() || "New";
  const category = input.category.trim() || "Sneakers";
  if (!brand || !name || !imageUrl) {
    throw new Error("Brand, name, and image URL are required");
  }
  if (!Number.isFinite(input.lowestAsk) || input.lowestAsk < 0) {
    throw new Error("Lowest ask must be a non-negative number");
  }
  if (!Number.isFinite(input.lastSale) || input.lastSale < 0) {
    throw new Error("Last sale must be a non-negative number");
  }
  if (!/^https?:\/\//i.test(imageUrl)) {
    throw new Error("Image URL must start with http:// or https://");
  }
  return {
    brand,
    name,
    imageUrl,
    lowestAsk: Math.round(input.lowestAsk),
    lastSale: Math.round(input.lastSale),
    condition,
    category,
  };
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const data = normalizeInput(input);
  const id = crypto.randomUUID();
  const rows = await sql<ProductRow>(
    `insert into products (id, brand, name, image_url, lowest_ask, last_sale, condition, category)
     values ($1, $2, $3, $4, $5, $6, $7, $8)
     returning id, brand, name, image_url, lowest_ask, last_sale, condition, category, created_at, updated_at`,
    [
      id,
      data.brand,
      data.name,
      data.imageUrl,
      data.lowestAsk,
      data.lastSale,
      data.condition,
      data.category,
    ],
  );
  return mapProduct(rows[0]);
}

export async function updateProduct(
  id: string,
  input: ProductInput,
): Promise<Product | null> {
  const data = normalizeInput(input);
  const rows = await sql<ProductRow>(
    `update products
     set brand = $2,
         name = $3,
         image_url = $4,
         lowest_ask = $5,
         last_sale = $6,
         condition = $7,
         category = $8,
         updated_at = now()
     where id = $1
     returning id, brand, name, image_url, lowest_ask, last_sale, condition, category, created_at, updated_at`,
    [
      id,
      data.brand,
      data.name,
      data.imageUrl,
      data.lowestAsk,
      data.lastSale,
      data.condition,
      data.category,
    ],
  );
  return rows[0] ? mapProduct(rows[0]) : null;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const rows = await sql<{ id: string }>(
    `delete from products where id = $1 returning id`,
    [id],
  );
  return rows.length > 0;
}
