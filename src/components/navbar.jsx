import React from "react";

function Navbar() {
  return (
    <nav className="bg-white shadow-sm py-3">
      <div className="container mx-auto flex space-x-6">
        <a href="#" className="text-gray-700 hover:text-orange-500">Home</a>
        <a href="#" className="text-gray-700 hover:text-orange-500">Products</a>
        <a href="#" className="text-gray-700 hover:text-orange-500">Categories</a>
        <a href="#" className="text-gray-700 hover:text-orange-500">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
