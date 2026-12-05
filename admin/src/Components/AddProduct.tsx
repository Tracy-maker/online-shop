import { useState, ChangeEvent } from "react";
import { requestAI } from "../lib/ai";
import { useNavigate } from "react-router-dom";
import { Product, SubcategoryOptions,subcategoryOptions } from "../types";

const AddProduct: React.FC = () => {
  const navigate = useNavigate();
  const [images, setImages] = useState<File[]>([]);
  const [productDetails, setProductDetails] = useState<Product>({
    id: "",
    name: "",
    description: "",
    category: "women",
    subcategory: "dress",
    price: 0,
    color: "Black",
    sizes: [],
    bestSeller: false,
  });

  const [loading, setLoading] = useState(false);
  const [facts, setFacts] = useState('');
  const [draft, setDraft] = useState<{title: string; description: string; seoTitle: string; seoDescription: string} | null>(null);
  const [draftBusy, setDraftBusy] = useState(false);
  const [draftError, setDraftError] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  async function generateDraft() {
    if (draftBusy) return;
    setDraftBusy(true); setDraft(null); setDraftError('');
    try {
      const data = await requestAI('product-draft', {name: productDetails.name, category: productDetails.category, subcategory: productDetails.subcategory, color: productDetails.color, facts});
      setDraft(data.draft);
    } catch (err) { setDraftError(err instanceof Error ? err.message : 'Draft failed.'); }
    finally { setDraftBusy(false); }
  }

  const toggleSize = (size: string) => {
    setProductDetails((prevDetails) => ({
      ...prevDetails,
      sizes: prevDetails.sizes.includes(size)
        ? prevDetails.sizes.filter((s) => s !== size)
        : [...prevDetails.sizes, size],
    }));
  };

  const imageHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length > 4) {
      alert("You can upload a maximum of 4 images.");
      return;
    }
    setImages(selectedFiles);
  };

  const changeHandler = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
  
    if (e.target instanceof HTMLInputElement) {
      if (type === "checkbox") {
        setProductDetails((prev) => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
      } else {
        setProductDetails((prev) => ({ ...prev, [name]: value }));
      }
    } else if (e.target instanceof HTMLSelectElement) {
      if (name === "category" && value in subcategoryOptions) {
        const categoryKey = value as keyof SubcategoryOptions;
        setProductDetails((prev) => ({
          ...prev,
          category: categoryKey,
          subcategory: subcategoryOptions[categoryKey][0],
        }));
      } else {
        setProductDetails((prev) => ({ ...prev, [name]: value }));
      }
    } else if (e.target instanceof HTMLTextAreaElement) {
      setProductDetails((prev) => ({ ...prev, [name]: value }));
    }
  };
  
  

  const validateForm = (): boolean => {
    if (
      !productDetails.name ||
      !productDetails.description ||
      !productDetails.price ||
      images.length === 0
    ) {
      alert(
        "Please fill in all required fields and upload at least one image."
      );
      return false;
    }
    return true;
  };

  const addProduct = async () => {
    if (!validateForm()) return;

    setLoading(true);

    try {
      const formData = new FormData();
      images.forEach((image, i) => formData.append(`image${i + 1}`, image));
      Object.entries(productDetails).forEach(([key, value]) => {
        if (key !== 'id' && key !== 'sizes') formData.append(key, String(value));
      });
      formData.append('sizes', JSON.stringify(Object.fromEntries(productDetails.sizes.map(size => [size, quantities[size] || 0]))));
      formData.append('usage', 'casual');
      const addResponse = await fetch('/api/products/add', { method: 'POST', headers: { Authorization: `Bearer ${localStorage.getItem('admin-token') || ''}` }, body: formData });
      if (!addResponse.ok) throw new Error('Failed to add product. Please log in as admin.');
      const addData = await addResponse.json();
      if (addData.success) {
        alert("Product successfully added!");
        setProductDetails({
          name: "",
          description: "",
          category: "women",
          subcategory: "dress",
          price: 0,
          color: "Black",
          sizes: [],
          bestSeller: false,
        });
        setImages([]);
        setQuantities({}); setFacts(''); setDraft(null);
      } else {
        throw new Error("Failed to add product.");
      }
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rb-page rb-page-form">
      {/* Go Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="rb-button-secondary mb-6"
      >
        Go Back
      </button>

      <h2 className="rb-title mb-8">
        Add New Product
      </h2>

      <section className="rb-ai-panel p-5 sm:p-7 space-y-3 mb-8">
        <p className="rb-ai-label">Rimberio Intelligence</p><h3 className="text-2xl font-semibold">AI Product Listing Assistant</h3>
        <p className="text-sm text-gray-600">Enter a product name below and verified details here. Generate English copy and SEO suggestions, review them, then apply the title and description. Nothing is published automatically.</p>
        <textarea value={facts} onChange={e => setFacts(e.target.value)} maxLength={1500} rows={3} className="rb-field w-full" placeholder="e.g. 100% cotton, relaxed fit, machine wash cold (only if verified)" aria-label="Verified product facts"/>
        <button type="button" disabled={draftBusy || !facts.trim() || !productDetails.name.trim()} onClick={generateDraft} className="rb-button">{draftBusy ? 'Generating…' : 'Generate AI Draft'}</button>
        {draftError && <p role="alert" className="text-red-700 text-sm">{draftError}</p>}
        {draft && <div className="border rounded p-4 space-y-2"><p><strong>Title:</strong> {draft.title}</p><p><strong>Description:</strong> {draft.description}</p><p><strong>SEO title:</strong> {draft.seoTitle}</p><p><strong>SEO description:</strong> {draft.seoDescription}</p><p className="text-xs text-gray-500">SEO suggestions are for manual copying; the original product schema has no SEO fields.</p><button type="button" onClick={() => setProductDetails(prev => ({...prev, name: draft.title, description: draft.description}))} className="rb-button-secondary">Apply title & description</button></div>}
      </section>
      {/* Form Fields */}
      <div className="space-y-8 rb-surface p-4 sm:p-8">
        {/* Product Name */}
        <div>
          <label className="block text-lg font-medium mb-2">
            Product Name <span className="text-red-500">*</span>
          </label>
          <input
            value={productDetails.name}
            onChange={changeHandler}
            type="text"
            name="name"
            placeholder="Enter product name"
            className="rb-field w-full"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-lg font-medium mb-2">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            value={productDetails.description}
            onChange={changeHandler}
            name="description"
            rows={4}
            placeholder="Enter product description"
            className="rb-field w-full"
          ></textarea>
        </div>
 
        {/* Category and Subcategory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-medium mb-2">Category</label>
            <select
              value={productDetails.category}
              onChange={changeHandler}
              name="category"
              className="rb-field w-full"
            >
              <option value="women">Women</option>
              <option value="men">Men</option>
              <option value="kids">Kids</option>
            </select>
          </div>
          <div>
            <label className="block text-lg font-medium mb-2">
              Subcategory
            </label>
            <select
              value={productDetails.subcategory}
              onChange={changeHandler}
              name="subcategory"
              className="rb-field w-full"
            >
              {subcategoryOptions[productDetails.category].map(
                (subcategory) => (
                  <option key={subcategory} value={subcategory}>
                    {subcategory.charAt(0).toUpperCase() + subcategory.slice(1)}
                  </option>
                )
              )}
            </select>
          </div>
        </div>

        {/* Price */}
        <div>
          <label className="block text-lg font-medium mb-2">
            Price (AUD) <span className="text-red-500">*</span>
          </label>
          <input
            value={productDetails.price}
            onChange={changeHandler}
            type="number"
            name="price"
            placeholder="Enter product price"
            className="rb-field w-full"
          />
        </div>

        {/* Color and Best Seller */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-medium mb-2">Color</label>
            <select
              value={productDetails.color}
              onChange={changeHandler}
              name="color"
              className="rb-field w-full"
            >
              <option value="Black">Black</option>
              <option value="White">White</option>
              {/* Other options */}
            </select>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="checkbox"
              name="bestSeller"
              checked={productDetails.bestSeller}
              onChange={changeHandler}
              className="w-5 h-5 focus:ring-2 focus:ring-gray-500 rounded border-gray-300"
            />
            <label className="text-lg font-medium text-gray-700">
              Add to Best Seller
            </label>
          </div>
        </div>

        {/* Sizes */}
        <div>
          <p className="mb-2">Select Sizes</p>
          <div className="flex flex-wrap gap-3">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <button
                type="button"
                aria-pressed={productDetails.sizes.includes(size)}
                key={size}
                onClick={() => toggleSize(size)}
                className={`px-3 py-1 cursor-pointer rounded-lg ${
                  productDetails.sizes.includes(size)
                    ? "bg-gray-800 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {productDetails.sizes.length > 0 && <section className="rb-surface p-4"><h3 className="font-semibold mb-2">Stock quantity per selected size</h3><div className="flex flex-wrap gap-3">{productDetails.sizes.map(size => <label key={size} className="flex items-center gap-2">{size}<input type="number" min={0} max={100000} step={1} value={quantities[size] || 0} onChange={e => setQuantities(prev => ({...prev, [size]: Math.min(100000, Math.max(0, Math.floor(Number(e.target.value) || 0)))}))} className="border rounded p-2 w-24"/></label>)}</div></section>}

        {/* Image Upload */}
        <div>
          <label className="block text-lg font-medium mb-2">
            Product Images (1-4) <span className="text-red-500">*</span>
          </label>
          <div className="flex flex-wrap gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="w-24 h-24 rounded-lg border border-gray-300 bg-gray-50 flex items-center justify-center"
              >
                {images[index] ? (
                  <img
                    src={URL.createObjectURL(images[index])}
                    alt={`Preview ${index + 1}`}
                    className="object-cover w-full h-full rounded-lg"
                  />
                ) : (
                  <span className="text-gray-400">No Image</span>
                )}
              </div>
            ))}
          </div>
          <input
            type="file"
            name="images"
            multiple
            accept="image/*"
            onChange={imageHandler}
            className="mt-4 max-w-full"
          />
        </div>

        {/* Add Product Button */}
        <button
          onClick={addProduct}
          disabled={loading}
          className={`w-full py-4 rounded-lg font-semibold shadow-md transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gray-800 text-white hover:bg-gray-700"
          }`}
        >
          {loading ? "Adding Product..." : "Add Product"}
        </button>
      </div>
    </div>
  );
};

export default AddProduct;
