export function HeroSection() {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 py-16 md:py-24 text-center bg-white">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl lg:text-5xl leading-tight font-bold text-[#2C1810] mb-4">
          Discover Our Curated Coffee Menu <br className="hidden md:inline" />{" "}
          Crafting the Perfect Brew, Every Time
        </h1>
        <p className="text-yellow-800 text-sm md:text-base">
          Explore a world of exceptional flavors, hand-selected blends, and
          artisanal coffee crafted just for you.
        </p>
      </div>
    </div>
  );
}
