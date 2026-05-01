import { useState, useEffect, useRef } from "react";

const Topbar = ({
  search,
  setSearch,
  price,
  setPrice,
  categories = [],
  selectedCategory,
  setSelectedCategory,
}) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleSelect = (cat) => {
    setSelectedCategory(cat);
    setOpen(false);
  };

  return (
    <div className="bg-white shadow p-4 sticky top-0 z-40 mb-3 rounded-2xl">
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-72 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex items-center gap-2 w-full md:w-60">
          <input
            type="range"
            min="20"
            max="2000"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm font-medium">₹{price}</span>
        </div>
        <div className="relative w-full md:w-60" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="capitalize w-full border px-4 py-2 rounded-xl text-left bg-white"
          >
            {selectedCategory || "Select Category"}
          </button>
          {open && (
            <div className="absolute z-50 mt-2 w-full bg-white border rounded-xl shadow max-h-60 overflow-y-auto">
              <div
                onClick={() => handleSelect("")}
                className={`px-4 py-2 cursor-pointer hover:bg-gray-100 ${
                  selectedCategory === "" ? "bg-gray-100 font-medium" : ""
                }`}
              >
                All Categories
              </div>
              {categories.map((cat, i) => (
                <div
                  key={i}
                  onClick={() => handleSelect(cat)}
                  className={`capitalize px-4 py-2 cursor-pointer hover:bg-gray-100 ${
                    selectedCategory === cat ? "bg-blue-100 font-medium" : ""
                  }`}
                >
                  {cat}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Topbar;
