import { useState } from "react";

export default function SearchFilters() {
  const [selectedFilter, setSelectedFilter] = useState("all");

  const handleClick = (filterName: string) => {
    setSelectedFilter(filterName);
  };
  console.log(selectedFilter);
  return (
    <div className="flex items-center gap-4 mt-4">
      <h5
        className={`text-sm border border-gray-800 px-3 py-1 ${selectedFilter === "all" ? "bg-btn-primary" : "bg-none"} rounded-lg cursor-pointer shadow-sm transition duration-150 ease-in-out hover:border-blue-700 active:scale-95 active:shadow-inner`}
        onClick={() => handleClick("all")}
      >
        All
      </h5>
      <h5
        className={`text-sm border border-gray-800 px-3 py-1 ${selectedFilter === "active" ? "bg-btn-primary" : "bg-none"} rounded-lg cursor-pointer shadow-sm transition duration-150 ease-in-out hover:border-blue-700 active:scale-95 active:shadow-inner`}
        onClick={() => handleClick("active")}
      >
        Active
      </h5>
      <h5
        className={`text-sm border border-gray-800 px-3 py-1 ${selectedFilter === "draft" ? "bg-btn-primary" : "bg-none"} rounded-lg cursor-pointer shadow-sm transition duration-150 ease-in-out hover:border-blue-700 active:scale-95 active:shadow-inner`}
        onClick={() => handleClick("draft")}
      >
        Draft
      </h5>
      <h5
        className={`text-sm border border-gray-800 px-3 py-1 ${selectedFilter === "archived" ? "bg-btn-primary" : "bg-none"} rounded-lg cursor-pointer shadow-sm transition duration-150 ease-in-out hover:border-blue-700 active:scale-95 active:shadow-inner`}
        onClick={() => handleClick("archived")}
      >
        Archived
      </h5>
    </div>
  );
}
