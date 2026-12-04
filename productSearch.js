import { readFileSync } from "node:fs";

export function loadProducts() {
  const data = JSON.parse(readFileSync("products.json", "utf-8"));
  return data.products;
}

export function searchProducts(query) {
  const products = loadProducts();
  query = query.toLowerCase();

  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.model_number.toLowerCase().includes(query)
  );
}

export function getPriceRange(category) {
  const products = searchProducts(category);

  if (products.length === 0) {
    return null;
  }

  const prices = products.map((p) => p.price);

  return {
    minimum: Math.min(...prices),
    maximum: Math.max(...prices),
    count: prices.length,
  };
}

export function getModelNumber(productName) {
  const products = searchProducts(productName);

  if (products.length === 0) {
    return null;
  }

  return products[0].model_number;
}

export function getAveragePrice(category) {
  const products = searchProducts(category);

  if (products.length === 0) {
    return null;
  }

  const prices = products.map((p) => p.price);

  return prices.reduce((sum, price) => sum + price, 0) / prices.length;
}

export function getInventory(productName) {
  const products = searchProducts(productName);

  if (products.length === 0) {
    return null;
  }

  return products.map((p) => ({
    name: p.name,
    quantity: p.quantity_in_stock,
  }));
}
