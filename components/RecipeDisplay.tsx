
import React from 'react';
import type { Recipe } from '../types';
import { RecipeCard } from './RecipeCard';

interface RecipeDisplayProps {
  recipes: Recipe[];
  isLoading: boolean;
  error: string | null;
  pantryItemCount: number;
}

const LoadingSkeleton = () => (
  <div className="space-y-4">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="bg-white p-6 rounded-lg shadow-md animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6 mb-6"></div>
        <div className="h-5 bg-gray-200 rounded w-1/4 mb-4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded"></div>
          <div className="h-4 bg-gray-200 rounded"></div>
          <div className="h-4 bg-gray-200 rounded"></div>
        </div>
      </div>
    ))}
  </div>
);

const InitialState = () => (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-lg shadow-lg h-full">
      <img src="https://picsum.photos/seed/recipes/300/200" alt="Delicious food" className="rounded-lg mb-6 shadow-md" />
      <h3 className="text-2xl font-bold text-brand-brown mb-2">Ready to Cook?</h3>
      <p className="text-gray-600 max-w-sm">
        Add ingredients to your pantry, then click "Find Recipes" to discover amazing dishes you can make right now!
      </p>
    </div>
);


export function RecipeDisplay({ recipes, isLoading, error, pantryItemCount }: RecipeDisplayProps): React.ReactElement {
  return (
    <div className="bg-transparent p-0 lg:p-6 rounded-lg h-full">
       <h2 className="text-2xl font-bold text-brand-brown border-b-2 border-brand-green pb-2 mb-6 hidden lg:block">Recipe Suggestions</h2>
      {isLoading && <LoadingSkeleton />}
      
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
          <p className="font-bold">Oh no!</p>
          <p>{error}</p>
        </div>
      )}

      {!isLoading && !error && recipes.length > 0 && (
        <div className="space-y-6">
          {recipes.map((recipe, index) => (
            <RecipeCard key={index} recipe={recipe} />
          ))}
        </div>
      )}

      {!isLoading && !error && recipes.length === 0 && (
        <InitialState />
      )}
    </div>
  );
}
