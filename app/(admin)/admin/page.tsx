
import ProductList from "@/components/pages/admin/components/product-list";

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#211710] p-8 text-white">
      <h1 className="mb-2 text-3xl font-bold">
        Coffee Admin Dashboard
      </h1>

      <p className="mb-8 text-[#c5a880]">
        Manage your coffee products
      </p>

      <ProductList />
    </main>
  );
}
