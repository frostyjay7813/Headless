import { index, route, layout } from "@react-router/dev/routes";

export default [
  // This tells the app: "The home page is inside routes/_index.jsx"
  index("routes/_index.jsx"),

  // This handles the dynamic product pages
  route("products/:handle", "routes/products.$handle.jsx"),

  // This handles the cart
  route("cart", "routes/cart.jsx"),
];
