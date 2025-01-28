import { Button } from "@/components/ui/button";

export function CategoryButtons({
  categories,
  activeCategory,
  setActiveCategory,
  setSearchQuery,
}) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-8 md:mb-12">
      {categories.map((category) => (
        <Button
          key={category.name}
          onClick={() => {
            setActiveCategory(category.name);
            setSearchQuery("");
          }}
          variant={activeCategory === category.name ? "default" : "outline"}
          className={`flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base ${
            activeCategory === category.name
              ? "bg-[#4A3933] text-[#F5E6D3]"
              : "bg-[#ffffff] text-[#4A3933] border-[#4A3933]"
          }`}
        >
          <category.icon className="w-4 h-4 md:w-5 md:h-5" />
          {category.name}
        </Button>
      ))}
    </div>
  );
}
