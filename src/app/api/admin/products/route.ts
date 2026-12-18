import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { createProduct, listProducts } from "@/lib/products";

export async function GET() {
  const admin = await requireAdmin();
  if (admin instanceof Response) return admin;
  const products = await listProducts();
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (admin instanceof Response) return admin;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  try {
    const product = await createProduct({
      brand: String(body.brand ?? ""),
      name: String(body.name ?? ""),
      imageUrl: String(body.imageUrl ?? ""),
      lowestAsk: Number(body.lowestAsk),
      lastSale: Number(body.lastSale),
      condition: String(body.condition ?? "New"),
      category: String(body.category ?? "Sneakers"),
    });
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not create" },
      { status: 400 },
    );
  }
}
