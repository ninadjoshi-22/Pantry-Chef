
import React, { useState, useCallback } from 'react';
import { PantryManager } from './components/PantryManager';
import { RecipeDisplay } from './components/RecipeDisplay';
import { ChefHatIcon } from './components/icons/ChefHatIcon';
import type { PantryItem, Recipe } from './types';
import { generateRecipes } from './services/geminiService';

function App(): React.ReactElement {
  const [pantryItems, setPantryItems] = useState<PantryItem[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddItem = (item: Omit<PantryItem, 'id'>) => {
    setPantryItems(prevItems => [
      ...prevItems,
      { ...item, id: Date.now().toString() }
    ]);
  };

  const handleRemoveItem = (id: string) => {
    setPantryItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const handleFindRecipes = useCallback(async () => {
    if (pantryItems.length === 0) {
      setError("Your pantry is empty! Add some ingredients first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setRecipes([]);

    try {
      const ingredientNames = pantryItems.map(item => item.name);
      const generatedRecipes = await generateRecipes(ingredientNames);
      setRecipes(generatedRecipes);
    } catch (e) {
      console.error(e);
      setError("Sorry, I couldn't come up with recipes right now. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [pantryItems]);

  return (
    <div className="min-h-screen font-sans">
      <header className="bg-brand-green shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ChefHatIcon className="h-8 w-8 text-white" />
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Pantry Chef
            </h1>
          </div>
          <p className="text-white hidden sm:block">Your AI kitchen assistant</p>
        </div>
      </header>
      
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <PantryManager 
            items={pantryItems} 
            onAddItem={handleAddItem} 
            onRemoveItem={handleRemoveItem}
            onFindRecipes={handleFindRecipes}
            isLoading={isLoading}
          />
          <RecipeDisplay 
            recipes={recipes} 
            isLoading={isLoading} 
            error={error}
            pantryItemCount={pantryItems.length}
          />
        </div>
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm mt-8">
        <p>Powered by AI to help you cook smarter and waste less.</p>
      </footer>
    </div>
  );
}

export default App;
