import React from 'react';
import type { Recipe } from '../types';
import { ClockIcon } from './icons/ClockIcon';
import { ListIcon } from './icons/ListIcon';

interface RecipeCardProps {
  recipe: Recipe;
}

// Fix: Changed to a memoized component to resolve a TypeScript error related to the `key` prop.
export const RecipeCard = React.memo(({ recipe }: RecipeCardProps): React.ReactElement => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <div className="p-6">
        <h3 className="text-2xl font-bold font-serif text-brand-brown mb-2">{recipe.recipeName}</h3>
        <p className="text-gray-600 mb-4">{recipe.description}</p>
        
        <div className="flex items-center text-sm text-gray-500 mb-6">
          <ClockIcon className="h-5 w-5 mr-2 text-brand-green"/>
          <span>{recipe.prepTime}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold text-lg text-brand-brown mb-2 flex items-center">
              <ListIcon className="h-5 w-5 mr-2 text-brand-green" />
              Ingredients Used
            </h4>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {recipe.ingredientsUsed.map((ing, i) => <li key={i}>{ing}</li>)}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg text-brand-brown mb-2">Instructions</h4>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              {recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
});
