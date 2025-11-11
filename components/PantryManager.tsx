
import React, { useState } from 'react';
import type { PantryItem } from '../types';
import { PantryItemCard } from './PantryItemCard';
import { PlusIcon } from './icons/PlusIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface PantryManagerProps {
  items: PantryItem[];
  onAddItem: (item: Omit<PantryItem, 'id'>) => void;
  onRemoveItem: (id: string) => void;
  onFindRecipes: () => void;
  isLoading: boolean;
}

export function PantryManager({ items, onAddItem, onRemoveItem, onFindRecipes, isLoading }: PantryManagerProps): React.ReactElement {
  const [itemName, setItemName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (itemName.trim()) {
      onAddItem({ name: itemName.trim(), expiryDate: expiryDate || undefined });
      setItemName('');
      setExpiryDate('');
    }
  };
  
  const sortedItems = [...items].sort((a, b) => {
    if (!a.expiryDate) return 1;
    if (!b.expiryDate) return -1;
    return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
  });

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg space-y-6 h-full">
      <h2 className="text-2xl font-bold text-brand-brown border-b-2 border-brand-green pb-2">My Pantry</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="e.g., Chicken Breast"
            className="flex-grow p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-green focus:outline-none"
            aria-label="Ingredient Name"
          />
          <input
            type="date"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
            className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-green focus:outline-none"
            aria-label="Expiration Date"
          />
        </div>
        <button 
          type="submit" 
          className="w-full flex justify-center items-center gap-2 bg-brand-green text-white font-bold py-3 px-4 rounded-md hover:bg-brand-green-dark transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green-dark disabled:bg-gray-400"
          disabled={!itemName.trim()}
        >
          <PlusIcon className="h-5 w-5" />
          Add Ingredient
        </button>
      </form>
      
      <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
        {sortedItems.length === 0 ? (
          <p className="text-gray-500 text-center py-4">Your pantry is looking a bit empty!</p>
        ) : (
          sortedItems.map(item => (
            <PantryItemCard key={item.id} item={item} onRemove={onRemoveItem} />
          ))
        )}
      </div>

      <button
        onClick={onFindRecipes}
        disabled={isLoading || items.length === 0}
        className="w-full mt-4 flex justify-center items-center gap-3 bg-brand-brown text-white font-bold py-4 px-4 rounded-md hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-brown disabled:bg-gray-500 disabled:cursor-not-allowed disabled:transform-none"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Brewing up ideas...
          </>
        ) : (
          <>
            <SparklesIcon className="h-6 w-6" />
            Find Recipes
          </>
        )}
      </button>
    </div>
  );
}
