import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/_index.jsx"),
  route("products/:handle", "routes/products.$handle.jsx"),
  route("cart", "routes/cart.jsx"),
];
