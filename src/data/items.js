export const ITEMS = [
  { n: "Basic T-shirt", p: 45,  g: [1.14, 3.06], m: 0.37,  c: [["White", "#f4f2ee"], ["Ash", "#c9c7c2"], ["Charcoal", "#3b3c3f"], ["Navy", "#27324d"]] },
  { n: "Basic Sweater", p: 105, g: [49.7, 1.39], m: 25.0,  c: [["White", "#f6f4ef"], ["Oat", "#ddd3c2"], ["Sage", "#b9c2ae"], ["Black", "#1f1f21"]] },
  { n: "Linen Shirt",   p: 95,  g: [98.2, 3.33], m: 49.86, c: [["White", "#f7f6f1"], ["Sand", "#d9ccb4"], ["Sky", "#bcd0e2"], ["Olive", "#717556"]] },
  { n: "Grey Hoodie",   p: 110, g: [1.14, 93.3], m: 74.77, c: [["Heather", "#a9a9a8"], ["Bone", "#e6e1d6"], ["Forest", "#33463a"], ["Black", "#1f1f21"]] },
  { n: "Ringer Tee",    p: 55,  g: [49.7, 95.3], m: 99.35, c: [["White / Black", "#f4f2ee"], ["Cream / Navy", "#efe6d3"], ["Grey / Red", "#c9c7c2"], ["White / Green", "#e9efe8"]] },
];

export const BOTTOMS_ITEMS = [
  { n: "Tailored Trousers",   p: 120, g: [0, 0],     m: 0,   c: [["Charcoal", "#4a4b4f"], ["Black", "#1f1f21"], ["Navy", "#27324d"], ["Taupe", "#8f8578"]] },
  { n: "Classic Denim Jeans", p: 98,  g: [50, 0],    m: 25,  c: [["Indigo", "#385a82"], ["Vintage Blue", "#6182a8"], ["Washed Black", "#2c2d30"], ["Ecru", "#e8e2d5"]] },
  { n: "Beige Chinos",        p: 85,  g: [100, 0],   m: 50,  c: [["Beige", "#c8b79b"], ["Olive", "#6e7355"], ["Navy", "#27324d"], ["Stone", "#d9d4c7"]] },
  { n: "Cargo Pants",         p: 115, g: [0, 100],   m: 75,  c: [["Black", "#1e1f21"], ["Olive", "#555d47"], ["Slate", "#545b63"], ["Sand", "#c5b69d"]] },
  { n: "Relaxed Sweatpants",  p: 75,  g: [50, 100],  m: 100, c: [["Heather Grey", "#a6a8ab"], ["Oat", "#ddd3c2"], ["Forest", "#33463a"], ["Charcoal", "#36373a"]] },
];

export const CATEGORIES = {
  0: { items: ITEMS, isBottoms: false },
  1: { items: BOTTOMS_ITEMS, isBottoms: true },
};

export const TABS = ["Tops", "Bottoms", "Outerwear", "Shoes", "Accessories"];
export const SIZES = ["S", "M", "L", "XL"];
export const EASE = "cubic-bezier(.2,.8,.2,1)";
export const SCAN_EASE = "cubic-bezier(.65,0,.35,1)";
