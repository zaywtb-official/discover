export type Find = {
  id: string;
  brand: string;
  name: string;
  image: string;
  from: number;
  cleared: number;
  status: "Fresh" | "Hot" | "Quiet";
};

export const lanes = ["Tonight", "Sneakers", "Fits", "Gear", "Under $150"] as const;

export const finds: Find[] = [
  {
    id: "1",
    brand: "Nike",
    name: "Air Max Pulse Red",
    image: "/products/shoe1.jpg",
    from: 186,
    cleared: 172,
    status: "Hot",
  },
  {
    id: "2",
    brand: "Nike",
    name: "Air Jordan 1 High OG",
    image: "/products/shoe2.jpg",
    from: 245,
    cleared: 230,
    status: "Fresh",
  },
  {
    id: "3",
    brand: "Nike",
    name: "Air Max 90 Essential",
    image: "/products/shoe3.jpg",
    from: 128,
    cleared: 119,
    status: "Quiet",
  },
  {
    id: "4",
    brand: "Nike",
    name: "Trail Pack Runner",
    image: "/products/shoe4.jpg",
    from: 154,
    cleared: 149,
    status: "Fresh",
  },
  {
    id: "5",
    brand: "Nike",
    name: "Air Zoom Pegasus",
    image: "/products/shoe5.jpg",
    from: 112,
    cleared: 105,
    status: "Hot",
  },
  {
    id: "6",
    brand: "Converse",
    name: "Chuck 70 Hi Classic",
    image: "/products/shoe6.jpg",
    from: 89,
    cleared: 84,
    status: "Quiet",
  },
  {
    id: "7",
    brand: "Nike",
    name: "Dunk Low Retro",
    image: "/products/shoe7.jpg",
    from: 168,
    cleared: 155,
    status: "Hot",
  },
  {
    id: "8",
    brand: "Nike",
    name: "Air Force 1 Shadow",
    image: "/products/shoe8.jpg",
    from: 134,
    cleared: 128,
    status: "Fresh",
  },
];

export const featured = finds[1];
