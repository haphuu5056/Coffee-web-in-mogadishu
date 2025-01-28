import images from "../public/images";
export const coffeeOffers = [
  {
    name: "Signature Latte",
    price: "$4.50",
    description: "Rich espresso with velvety steamed milk and custom art",
    image: images.coffe6,
    category: "Hot Drinks",
  },

 
  {
    name: "Iced Latted",
    description: " A refreshing combination of smooth espresso, creamy milk, and ice. ",
    image: images.coffe3,
    price: "$4.25",
    category: "Cold Drinks",
  },
  {
    name: "Somali Spiced Tea",
    description: "Traditional spiced tea with cardamom, cinnamon and cloves.",
    image: images.feature8,
    price: "$3.75",
    category: "Hot Drinks",
  }
  
];

export const bestSellingBeans = [
  {
    id: 1,
    name: "Caramel Machito",
    description: "A rich caramel-flavored coffee with a smooth, sweet finish.",
    price: 12.99,
    image: images.feature4,
  },
  {
    id: 2,
    name: "Malabar Civet Coffee",
    description: "A delicious blend of coffee with a unique blend of flavors.",
    price: 4.99,
    image: images.feature8,
  },
  {
    id: 3,
    name: "Espresso ", 
    description:
      "A warm blend of coffee with aromatic spices for a cozy flavor.",
    price: 14.99,
    image: images.feature5,
  },
  // {
  //   id: 4,
  //   name: " coffee with aromatic",
  //   description:
  //     "A refreshing iced coffee with the indulgence of caramel syrup.",
  //   price: 13.99,
  //   image: images.feature6,
  // },
];

export const popularBreakfasts = [
  {
    id: 1,
    name: "Pancake",
    price: 6.99,
    image: images.breakfst1,
  },
  {
    id: 2,
    name: "Shakshuka",
    price: 8.99,
    image: images.breakfst2,
  },
  {
    id: 3,
    name: "Bacon Sandwich",
    price: 7.99,
    image: images.breakfst3,
  },
  {
    id: 4,
    name: "Sea Food",
    price: 8.99,
    image: images.breakfst4,
  },
];

// Coffee Menu
export const coffeeMenu = [
  {
    name: "Espresso",
    price: 4,
    image: images.coffe1,
    description:
      "A rich, concentrated shot of coffee with bold and intense flavors. Perfect for a quick pick-me-up or as the base for other coffee drinks. Crafted from freshly ground beans to ensure a full-bodied taste.",
    tags: ["strong", "classic", "quick boost"],
  },
  {
    name: "Cappuccino",
    price: 6,
    image: images.coffe7,
    description:
      "A classic coffee favorite with a harmonious mix of rich espresso, steamed milk, and frothy foam. Often topped with a sprinkle of cocoa powder for added indulgence.",
    tags: ["frothy", "classic", "indulgent"],
  },

  {
    name: "Iced Latte",
    price: 6,
    image: images.coffe3,
    description:
      "A refreshing combination of smooth espresso, creamy milk, and ice. This drink is perfect for hot days or when you crave a chilled coffee treat with a balanced flavor profile.",
    tags: ["refreshing", "cold", "creamy"],
  },
  {
    name: "Americano",
    price: 3,
    image: images.coffe4,
    description:
      "A simple yet sophisticated coffee made by diluting espresso with hot water. It offers a mellow, smooth taste that is less intense than espresso but still packed with flavor.",
    tags: ["smooth", "light", "classic"],
  },
  {
    name: "Macchiato",
    price: 5,
    image: images.coffe5,
    description:
      "A beautifully layered drink featuring a bold espresso base topped with a delicate dollop of steamed milk. Perfect for those who enjoy a hint of creaminess in their coffee.",
    tags: ["layered", "creamy", "classic"],
  },
  {
    name: "Flat White",
    price: 7,
    image: images.coffe6,
    description:
      "A velvety blend of espresso and micro-foamed milk. This drink strikes the perfect balance between the strong flavors of espresso and the creamy texture of milk.",
    tags: ["smooth", "balanced", "creamy"],
  },
  {
    name: "Double Espresso",
    price: 5,
    image: images.coffe2,
    description:
      "Twice the espresso for those who love a stronger, more robust coffee experience. This drink delivers an extra dose of energy and flavor in every sip, ideal for coffee aficionados.",
    tags: ["strong", "bold", "energizing"],
  },
];

// Tea Menu
export const teaMenu = [
  { 
    name: "Lemon Tea", 
    price: 4, 
    image: images.tea1, 
    description: "A zesty and invigorating tea brewed with the tangy flavors of fresh lemon. Perfect for warming up on a chilly day or soothing the senses with its vibrant aroma.", 
    tags: ["citrusy", "invigorating", "light"] 
  },
  { 
    name: "Apple Cider Green Tea", 
    price: 5, 
    image: images.tea2, 
    description: "A delightful tropical twist on traditional tea. This refreshing beverage is infused with the sweet and juicy essence of mango, offering a unique and flavorful experience.", 
    tags: ["tropical", "sweet", "unique"] 
  },
  { 
    name: "Jasmine", 
    price: 4, 
    image: images.tea3, 
    description: "A fragrant green tea infused with the delicate aroma of jasmine flowers. Its subtle and soothing flavors make it perfect for relaxation and mindfulness.", 
    tags: ["fragrant", "relaxing", "floral"] 
  },
  { 
    name: "Green Tea", 
    price: 4, 
    image: images.tea1, 
    description: "A light and refreshing tea with a slightly grassy flavor profile. Packed with antioxidants, it's a healthy choice for tea lovers seeking a natural energy boost.", 
    tags: ["healthy", "refreshing", "antioxidant-rich"] 
  },
  { 
    name: "Mint Tea", 
    price: 4, 
    image: images.tea2, 
    description: "A cool and soothing tea with a fresh, minty aroma. Known for its calming properties, it's a great choice for unwinding after a long day.", 
    tags: ["cooling", "calming", "refreshing"] 
  },
];

// Non-Coffee Menu
export const nonCoffeeMenu = [
  { 
    name: "Hot Chocolate", 
    price: 5, 
    image: images.non1, 
    description: "A creamy, indulgent drink made with rich chocolate and milk. Perfect for warming up on a cold day or as a decadent treat for chocolate lovers.", 
    tags: ["chocolatey", "creamy", "comforting"] 
  },
  { 
    name: "Milkshake", 
    price: 6, 
    image: images.non2, 
    description: "A thick and creamy beverage blended with milk and your choice of delicious flavors. A classic treat for all ages.", 
    tags: ["thick", "classic", "sweet"] 
  },
  { 
    name: "Smoothie", 
    price: 7, 
    image: images.non3, 
    description: "A vibrant and healthy drink made with fresh fruits and natural ingredients. Packed with nutrients and bursting with flavor.", 
    tags: ["healthy", "fruity", "nutritious"] 
  },
  { 
    name: "Lemonade", 
    price: 4, 
    image: images.non4, 
    description: "A refreshing drink combining the tartness of fresh lemons with just the right amount of sweetness. Perfect for staying cool on a hot day.", 
    tags: ["refreshing", "citrusy", "cooling"] 
  },
  { 
    name: "Vanilla Milkshake", 
    price: 6, 
    image: images.non1, 
    description: "A smooth and creamy milkshake with the timeless flavor of vanilla. Simple, sweet, and always satisfying.", 
    tags: ["classic", "creamy", "timeless"] 
  },
];

// Desserts Menu
export const dessertMenu = [
  {
    name: "Chocolate Ice Cream Waffle",
    description: "A warm, crispy waffle topped with rich chocolate sauce and a scoop of creamy vanilla ice cream. A perfect blend of warm and cold textures.",
    image: images.dessert3,
    price: 5,
    tags: ["sweet", "crispy", "fruity"]
  },
  {
    name: "Raspberry Tiramisu",
    description: "Decadent layers of creamy mascarpone cheese and coffee-soaked biscuits, topped with fresh raspberries and a dusting of cocoa powder.",
    image: images.dessert1,
    price: 5,
    tags: ["spiced", "soft", "comforting"]
  },
  {
    name: "Berry Lemon Cheesecake",
    description: "A zesty lemon cheesecake, topped with fresh berries and a drizzle of chocolate, on a buttery graham cracker crust.",
    image: images.dessert2,
    price: 6,
    tags: ["citrusy", "classic", "refreshing"]
  },
  {
    name: "Nutty Strawberry Milkshake",
    description: "A refreshing strawberry milkshake blended with crunchy nuts and topped with whipped cream, perfect for a sweet treat.",
    image: images.dessert3,
    price: 4,
    tags: ["creamy", "fruity", "nutty"]
  },
  { 
    name: "Chocolate Waffle", 
    price: 7, 
    image: images.non1, 
    description: "A rich and chocolatey waffle topped with a decadent drizzle of chocolate sauce and a dusting of powdered sugar. A dream dessert for chocolate lovers.", 
    tags: ["chocolatey", "indulgent", "crispy"] 
  },
  { 
    name: "Brownies", 
    price: 5, 
    image: images.non1, 
    description: "Dense and fudgy chocolate squares with a perfectly crackly top. These brownies are rich and satisfying, ideal for a chocolate fix.", 
    tags: ["chocolatey", "dense", "rich"] 
  },
  { 
    name: "Cheesecake", 
    price: 6, 
    image: images.non1, 
    description: "A creamy and smooth dessert with a buttery graham cracker crust, topped with a hint of sweetness. Available in various flavors for every taste.", 
    tags: ["creamy", "classic", "decadent"] 
  },
  { 
    name: "Chocolate Muffin", 
    price: 4, 
    image: images.non1, 
    description: "A moist and chocolate-packed muffin with rich cocoa flavors and chocolate chips scattered throughout. Perfect for a quick dessert or snack.", 
    tags: ["chocolatey", "moist", "snackable"] 
  },
];

export const testimonials = [
  {
    name: "Aisha Mohamed",
    role: "Local Artist",
    content:
      "MogCoffee is my go-to spot for inspiration. The ambiance and the coffee are simply perfect for creative work!",
    rating: 5,
    avatar: images.person1,
  },
  {
    name: "Omar Hassan",
    role: "Tech Entrepreneur",
    content:
      "I've had business meetings here, and the atmosphere always impresses my clients. Not to mention, their espresso is top-notch!",
    rating: 5,
    avatar: images.person2,
  },
  {
    name: "Fatima Nur",
    role: "University Student",
    content:
      "As a student, I appreciate the quiet corners for studying. The staff is always friendly and the coffee keeps me going!",
    rating: 4,
    avatar: images.person3,
  },
];
