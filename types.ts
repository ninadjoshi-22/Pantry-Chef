
export interface PantryItem {
  id: string;
  name: string;
  expiryDate?: string;
}

export interface Recipe {
  recipeName: string;
  description: string;
  prepTime: string;
  ingredientsUsed: string[];
  instructions: string[];
}
