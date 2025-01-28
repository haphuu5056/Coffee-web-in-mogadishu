import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="relative max-w-xl mx-auto mb-8 md:mb-12">
      <Input
        type="search"
        placeholder="Search here"
        className="w-full pl-12 pr-4 py-2 md:py-3 rounded-full border-[#8B4513] border-opacity-20"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#8B4513] opacity-50" />
    </div>
  );
}
