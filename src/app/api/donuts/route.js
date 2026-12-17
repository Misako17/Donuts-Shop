import { NextResponse } from "next/server";

let donuts = [
  {
    id: 1,
    name: "Strawberry Sprinkle",
    category: "CLASSIC",
    price: "$3.50",
    description:
      "Classic fluffy yeast donut with rich strawberry glaze and rainbow sprinkles.",
    image: "/assets/strawberry-sprinkle.png",
  },
  {
    id: 2,
    name: "Double Chocolate",
    category: "CLASSIC",
    price: "$3.50",
    description:
      "Rich chocolate cake donut topped with smooth dark chocolate ganache.",
    image: "/assets/double-chocolate.png",
  },
  {
    id: 3,
    name: "Vanilla Dream",
    category: "CLASSIC",
    price: "$3.50",
    description:
      "Soft yeast donut dipped in sweet Madagascar vanilla bean glaze.",
    image: "/assets/vanilla-dream.png",
  },
  {
    id: 4,
    name: "Matcha Pistachio",
    category: "ADVENTURE",
    price: "$3.80",
    description:
      "Earthy Japanese matcha glaze topped with crushed roasted pistachios.",
    image: "/assets/matcha-pi.png",
  },
  {
    id: 5,
    name: "Caramel Crunch",
    category: "ADVENTURE",
    price: "$3.80",
    description:
      "Salted caramel glaze finished with crispy toffee bits and drizzle.",
    image: "/assets/caramel.png",
  },
  {
    id: 6,
    name: "Berry Blast",
    category: "SEASONS",
    price: "$3.80",
    description:
      "Tangy mixed berry glaze topped with freeze-dried raspberries.",
    image: "/assets/berry.png",
  },
  {
    id: 7,
    name: "Oreo Cookies & Cream",
    category: "ADVENTURE",
    price: "$3.80",
    description:
      "Sweet vanilla icing loaded with crushed chocolate sandwich cookies.",
    image: "/assets/oreo.png",
  },
  {
    id: 8,
    name: "Glazed Classic",
    category: "CLASSIC",
    price: "$3.00",
    description:
      "Our signature light and airy donut covered in a sweet sugar glaze.",
    image: null,
  },
  {
    id: 9,
    name: "Lemon Blueberry",
    category: "SEASONS",
    price: "$3.80",
    description:
      "Zesty lemon icing drizzled with sweet wild blueberry reduction.",
    image: "/assets/lemon-blueberry.png",
  },
  {
    id: 10,
    name: "Cinnamon Sugar",
    category: "CLASSIC",
    price: "$3.00",
    description:
      "Warm, fluffy donut generously coated in aromatic cinnamon sugar.",
    image: "/assets/cinnamon.png",
  },
  {
    id: 11,
    name: "Red Velvet",
    category: "SEASONS",
    price: "$3.80",
    description:
      "Velvety cocoa donut finished with a swirl of tangy cream cheese glaze.",
    image: "/assets/red-velvet.png",
  },
  {
    id: 12,
    name: "Coconut Almond",
    category: "ADVENTURE",
    price: "$3.80",
    description:
      "White chocolate glaze sprinkled with toasted coconut and sliced almonds.",
    image: "/assets/coconut.png",
  },
];

export async function GET() {
  return NextResponse.json(donuts);
}

export async function POST(request) {
  const newItem = await request.json();
  const created = {
    id: donuts.length + 1,
    ...newItem,
  };
  donuts.push(created);
  return NextResponse.json(created, { status: 201 });
}
