export type Product = {
  id: string;
  brand: string;
  name: string;
  image: string;
  lowestAsk: number;
  lastSale: number;
  condition: string;
};

export const categories = [
  "All",
  "Sneakers",
  "Apparel",
  "Accessories",
  "Collectibles",
  "Deals",
] as const;

export const products: Product[] = [
  {
    id: "1",
    brand: "Nike",
    name: "Air Max Pulse Red",
    image: "/products/shoe1.jpg",
    lowestAsk: 186,
    lastSale: 172,
    condition: "New",
  },
  {
    id: "2",
    brand: "Nike",
    name: "Air Jordan 1 High OG",
    image: "/products/shoe2.jpg",
    lowestAsk: 245,
    lastSale: 230,
    condition: "New",
  },
  {
    id: "3",
    brand: "Nike",
    name: "Air Max 90 Essential",
    image: "/products/shoe3.jpg",
    lowestAsk: 128,
    lastSale: 119,
    condition: "New",
  },
  {
    id: "4",
    brand: "Nike",
    name: "Running Pack — Trail",
    image: "/products/shoe4.jpg",
    lowestAsk: 154,
    lastSale: 149,
    condition: "New",
  },
  {
    id: "5",
    brand: "Nike",
    name: "Air Zoom Pegasus",
    image: "/products/shoe5.jpg",
    lowestAsk: 112,
    lastSale: 105,
    condition: "New",
  },
  {
    id: "6",
    brand: "Converse",
    name: "Chuck 70 Hi Classic",
    image: "/products/shoe6.jpg",
    lowestAsk: 89,
    lastSale: 84,
    condition: "New",
  },
  {
    id: "7",
    brand: "Nike",
    name: "Dunk Low Retro",
    image: "/products/shoe7.jpg",
    lowestAsk: 168,
    lastSale: 155,
    condition: "New",
  },
  {
    id: "8",
    brand: "Nike",
    name: "Air Force 1 Shadow",
    image: "/products/shoe8.jpg",
    lowestAsk: 134,
    lastSale: 128,
    condition: "New",
  },
];
