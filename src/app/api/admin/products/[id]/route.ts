import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { deleteProduct, updateProduct } from "@/lib/products";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
  const admin = await requireAdmin();
  if (admin instanceof Response) return admin;
  const { id } = await params;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  try {
    const product = await updateProduct(id, {
      brand: String(body.brand ?? ""),
      name: String(body.name ?? ""),
      imageUrl: String(body.imageUrl ?? ""),
      lowestAsk: Number(body.lowestAsk),
      lastSale: Number(body.lastSale),
      condition: String(body.condition ?? "New"),
      category: String(body.category ?? "Sneakers"),
    });
    if (!product) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ product });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not update" },
      { status: 400 },
    );
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const admin = await requireAdmin();
  if (admin instanceof Response) return admin;
  const { id } = await params;
  const ok = await deleteProduct(id);
  if (!ok) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
