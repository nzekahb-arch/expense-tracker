
import { sampleCategories } from "../data/sample-categories";

export const defaultCategories = sampleCategories.map((category) => ({
  ...category,
  is_default: 1,
}));
