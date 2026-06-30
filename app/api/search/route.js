import products from "../../data/products.json";

const synonyms = {
  "ice cream": [
    "ice cream",
    "gelato",
    "sorbet",
    "sherbet",
    "frozen yogurt",
    "frozen dessert",
    "ice cream bar"
  ],

  yogurt: [
    "yogurt",
    "greek yogurt",
    "skyr"
  ],

  chips: [
    "chips",
    "crisps",
    "snack"
  ],

  cookies: [
    "cookie",
    "cookies",
    "biscuit"
  ],

  soda: [
    "soda",
    "soft drink",
    "cola",
    "beverage"
  ],

  juice: [
    "juice",
    "beverage",
    "drink"
  ],

  milk: [
    "milk",
    "almond milk",
    "oat milk",
    "soy milk",
    "dairy milk"
  ],

  cereal: [
    "cereal",
    "granola",
    "breakfast"
  ]
};

export async function GET(req) {
  const { searchParams } = new URL(req.url);

  const query =
    searchParams.get("q")?.toLowerCase().trim() || "";

  if (!query) {
    return Response.json([]);
  }

  const searchTerms =
    synonyms[query] || [query];

  const filtered = products.filter((product) => {
    const text = `
      ${product.name || ""}
      ${product.brand || ""}
      ${product.category || ""}
      ${product.subCategory || ""}
    `.toLowerCase();

    return searchTerms.some((term) =>
      text.includes(term.toLowerCase())
    );
  });

  return Response.json(
    filtered.slice(0, 50)
  );
}