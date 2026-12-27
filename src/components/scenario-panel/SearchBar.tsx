import { useScenariosStore } from "@/store/useScenariosStore";
import { RiSearchLine } from "@remixicon/react";

export default function SearchBar() {
  const searchQuery = useScenariosStore((state) => state.searchQuery);
  const { setSearchQuery } = useScenariosStore((state) => state.actions);

  return (
    <div className="relative flex items-center">
      <RiSearchLine className="absolute left-3" size={20} />

      <input
        type="text"
        className="border border-gray-700 w-full py-2 pl-10 pr-4 text-sm rounded-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}
