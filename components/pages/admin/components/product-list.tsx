
"use client";

import { useEffect, useState } from "react";
import { coffeeService } from "@/entities/coffee/services/coffee.services";
import type { Coffee } from "@/entities/coffee/types/coffee.types";

export default function ProductList() {
  const [products, setProducts] = useState<Coffee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await coffeeService.getAll();
        setProducts(data);
      } catch (error) {
        console.error(error);
        setError("Failed to load coffee products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleCreate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    try {
      const newCoffee = await coffeeService.create({
        ...formData,
        price: Number(formData.price),
      });

      setProducts((current) => [newCoffee, ...current]);

      setFormData({
        name: "",
        description: "",
        price: "",
        image: "",
        category: "",
      });

      setShowForm(false);
    } catch (error) {
      console.error("Create coffee error:", error);
      setError("Failed to create coffee");
    }
  };

  if (loading) {
    return <p>Loading products...</p>;
  }


  

const handleEdit = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  if (!editingId) return;

  try {
    const updatedCoffee = await coffeeService.update(editingId, {
      ...formData,
      price: Number(formData.price),
    });

    setProducts((current) =>
      current.map((product) =>
        product.id === editingId ? updatedCoffee : product
      )
    );

    setEditingId(null);
    setShowForm(false);
    setFormData({
      name: "",
      description: "",
      price: "",
      image: "",
      category: "",
    });
  } catch (error) {
    console.error("Update coffee error:", error);
    setError("Failed to update coffee");
  }
};

const handleDelete = async (id: string) => {
  const confirmed = window.confirm("Delete this coffee product?");

  if (!confirmed) return;

  try {
    await coffeeService.delete(id);

    setProducts((current) =>
      current.filter((product) => product.id !== id)
    );
  } catch (error) {
    console.error("Delete coffee error:", error);
    setError("Failed to delete coffee");
  }
};

const startEdit = (product: Coffee) => {
  setEditingId(product.id);
  setFormData({
    name: product.name,
    description: product.description,
    price: String(product.price),
    image: product.image,
    category: product.category,
  });
  setShowForm(true);
};


  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Coffee Products</h2>

        <button
          onClick={() => {
  setShowForm(!showForm);
  setEditingId(null);
  setFormData({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
  });
}}
          className="rounded-lg bg-[#c49a62] px-5 py-3 font-semibold text-black"
        >
          {showForm ? "Cancel" : "+ Add Coffee"}
        </button>
      </div>

      {error && <p className="mb-4 text-red-400">{error}</p>}

      {showForm && (
        <form
         onSubmit={editingId ? handleEdit : handleCreate}
          className="mb-8 grid gap-4 rounded-xl border border-[#59402d] bg-[#382719] p-6 md:grid-cols-2"
        >
          <input
            required
            placeholder="Coffee name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="rounded-lg bg-[#211710] p-3"
          />

          <input
            required
            placeholder="Category"
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="rounded-lg bg-[#211710] p-3"
          />

          <input
            required
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Price"
            value={formData.price}
            onChange={(e) =>
              setFormData({ ...formData, price: e.target.value })
            }
            className="rounded-lg bg-[#211710] p-3"
          />

          <input
            required
            placeholder="Image path (e.g. /expresso.png)"
            value={formData.image}
            onChange={(e) =>
              setFormData({ ...formData, image: e.target.value })
            }
            className="rounded-lg bg-[#211710] p-3"
          />

          <textarea
            required
            placeholder="Description"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="rounded-lg bg-[#211710] p-3 md:col-span-2"
          />

          <button
            type="submit"
            className="rounded-lg bg-[#c49a62] p-3 font-semibold text-black md:col-span-2"
          >
            {editingId ? "Update Coffee" : "Save Coffee"}
          </button>
        </form>
      )}

      {products.length === 0 ? (
        <p className="text-[#c5a880]">No coffee products found.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#59402d]">
          <table className="w-full text-left">
            <thead className="bg-[#382719]">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t border-[#59402d]">
                  <td className="p-4">{product.name}</td>
                  <td className="p-4">{product.category}</td>
                  <td className="p-4">${product.price.toFixed(2)}</td>


                  <td className="p-4">
  <div className="flex gap-3">
    <button
      onClick={() => startEdit(product)}
      className="text-[#c49a62] hover:underline"
    >
      Edit
    </button>

    <button
      onClick={() => handleDelete(product.id)}
      className="text-red-400 hover:underline"
    >
      Delete
    </button>
  </div>
</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
