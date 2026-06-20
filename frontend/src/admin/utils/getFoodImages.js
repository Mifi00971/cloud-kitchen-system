import { foodImages } from "./foodImages";

export const getFoodImage = (name = "") => {
  const key = name.toLowerCase().trim().replace(/\s/g, "");

  if (key.includes("burger")) return foodImages.burger;
  if (key.includes("biryani")) return foodImages.biryani;
  if (key.includes("sandwich")) return foodImages.sandwich;
  if (key.includes("pizza")) return foodImages.pizza;
  if (key.includes("pasta")) return foodImages.pasta;

  return "https://via.placeholder.com/300";
};