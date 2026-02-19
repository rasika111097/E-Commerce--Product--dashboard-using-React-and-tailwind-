import React from "react";

const Header = ({ categories, selectedCategory, setSelectedCategory }) => {
  return (
    <header className="bg-blue-600 text-white p-4 flex flex-col md:flex-row justify-between items-center">
      <h1 className="text-2xl font-bold">Product Dashboard</h1>

      <select
        className="mt-2 md:mt-0 text-black p-2 rounded"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        {categories.map((cat, index) => (
          <option key={index} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </header>
  );
};

export default Header;