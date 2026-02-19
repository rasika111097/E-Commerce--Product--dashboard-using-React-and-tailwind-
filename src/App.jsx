import React, { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import productsData from "./data/products";

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");

  // Get unique categories
  const categories = ["All", ...new Set(productsData.map(p => p.category))];

  // Filtering Logic
  const filteredProducts = productsData
    .filter((product) => {
      // Category filter
      if (selectedCategory !== "All" && product.category !== selectedCategory) {
        return false;
      }

      // Stock filter
      if (stockFilter === "InStock" && !product.inStock) {
        return false;
      }
      if (stockFilter === "OutOfStock" && product.inStock) {
        return false;
      }

      // Search filter
      if (!product.name.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (sortOption === "low") return a.price - b.price;
      if (sortOption === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <Header
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Filters Section */}
      <div className="p-6 flex flex-col md:flex-row gap-4 justify-between items-center bg-white shadow">
        
        {/* Search */}
        <input
          type="text"
          placeholder="Search product..."
          className="border p-2 rounded w-full md:w-1/4"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Stock Filter */}
        <select
          className="border p-2 rounded"
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
        >
          <option value="All">All Stock</option>
          <option value="InStock">In Stock</option>
          <option value="OutOfStock">Sold Out</option>
        </select>

        {/* Sorting */}
        <select
          className="border p-2 rounded"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Sort By Price</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>
      </div>

      {/* Product List */}
      <ProductList products={filteredProducts} />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;