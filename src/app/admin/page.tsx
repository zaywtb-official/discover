import { redirect } from "next/navigation";
import { connection } from "next/server";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { getCurrentUser } from "@/lib/auth";
import { listProducts } from "@/lib/products";

export const instant = false;

export default async function AdminPage() {
  await connection();
  const user = await getCurrentUser();

  if (!user) {
    redirect("/account");
  }
  if (!user.isAdmin) {
    redirect("/account");
  }

  const products = await listProducts();
  return (
    <div className="min-h-full bg-bg text-text">
      <AdminDashboard initialProducts={products} />
    </div>
  );
}
