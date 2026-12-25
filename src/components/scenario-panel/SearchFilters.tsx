import { useScenariosStore } from "@/store/useScenariosStore";

export default function SearchFilters() {

    const CATEGORIES = ["all", "active", "draft", "archived"] as const;

  const selectedCategory = useScenariosStore((state) => state.selectedCategory);
  const { setSelectedCategory } = useScenariosStore((state) => state.actions);

  const handleClick = (filterName: string) => {
    setSelectedCategory(filterName);
  };
  return (

    <div className="flex items-center gap-4 mt-4">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          type="button"
          data-active={selectedCategory === category}
          onClick={() => handleClick(category)}
          className="text-sm capitalize border border-gray-800 px-3 py-1 rounded-lg cursor-pointer shadow-sm transition duration-150 ease-in-out hover:border-blue-700 active:scale-95 active:shadow-inner data-[active=true]:bg-btn-primary"
        >
          {category}
        </button>
      ))}
    </div>
  );
}
