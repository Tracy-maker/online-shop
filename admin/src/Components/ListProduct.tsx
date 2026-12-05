import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// Define types for Product
interface Product {
  id: string;
  name: string;
  image: string;
  old_price: number;
  new_price: number;
  category: string;
}

const ListProduct: React.FC = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]); // Explicitly type as an array of Product
  const navigate = useNavigate();

  // Fetch products from the server
  const fetchInfo = async (): Promise<void> => {
    try {
      const response = await fetch("/api/products/list");
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      const data: Product[] = result.products.map((p: any) => ({ ...p, id: p._id, image: p.images?.[0], old_price: p.price, new_price: p.price })); // Explicitly type as Product[]
      setAllProducts(data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };

  // Remove a product
  const removeProduct = async (id: string): Promise<void> => {
    if (window.confirm("Are you sure you want to remove this product?")) {
      try {
        await fetch("/api/products/remove", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("admin-token") || ""}`,
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id }),
        });
        await fetchInfo(); // Refresh the product list after removal
      } catch (error) {
        console.error("Failed to remove product:", error);
      }
    }
  };

  // Fetch products on component mount
  useEffect(() => {
    fetchInfo();
  }, []);

  return (
    <div className="rb-page">
      {/* Go Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="rb-button-secondary mb-6"
      >
        Go Back
      </button>

      <h1 className="rb-title mb-8">
        Product List
      </h1>

      {/* Table Header */}
      <div className="rb-surface overflow-x-auto"><div className="min-w-[680px]">
      <div className="grid grid-cols-6 gap-4 bg-gray-100 text-gray-800 font-medium p-4 border-b">
        <p className="text-center">Image</p>
        <p className="text-center">Title</p>
        <p className="text-center">Old Price</p>
        <p className="text-center">New Price</p>
        <p className="text-center">Category</p>
        <p className="text-center">Action</p>
      </div>

      {/* Product List */}
      <div className="divide-y divide-gray-200">
        {allProducts.length > 0 ? (
          allProducts.map((product) => (
            <div
              key={product.id}
              className="grid grid-cols-6 gap-4 items-center p-4 hover:bg-gray-50 transition"
            >
              {/* Product Image */}
              <div className="flex justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-20 rounded-md object-cover"
                />
              </div>

              {/* Product Details */}
              <p className="text-gray-800 font-medium text-center">
                {product.name}
              </p>
              <p className="text-gray-500 line-through text-center">
                ${product.old_price}
              </p>
              <p className="text-gray-800 font-semibold text-center">
                ${product.new_price}
              </p>
              <p className="text-gray-600 text-center capitalize">{product.category}</p>

              {/* Action Button */}
              <div className="flex justify-center">
                <button
                  onClick={() => removeProduct(product.id)}
                  aria-label={`Remove ${product.name}`} className="text-red-700 hover:text-red-900 transition"
                >
                  <img
                    src="https://img.icons8.com/?size=30&id=71200&format=png"
                    alt="remove"
                    className="w-5 h-5"
                  />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center py-6 text-gray-500">
            No products found. Please add some products.
          </p>
        )}
      </div></div></div>
    </div>
  );
};

export default ListProduct;
