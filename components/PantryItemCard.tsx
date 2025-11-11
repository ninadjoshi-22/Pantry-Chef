import React from 'react';
import type { PantryItem } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface PantryItemCardProps {
  item: PantryItem;
  onRemove: (id: string) => void;
}

// Fix: Changed to a memoized component to resolve a TypeScript error related to the `key` prop.
export const PantryItemCard = React.memo(({ item, onRemove }: PantryItemCardProps): React.ReactElement => {
  const getExpiryInfo = () => {
    if (!item.expiryDate) {
      return { text: '', color: 'border-gray-300' };
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiry = new Date(item.expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { text: `Expired ${-diffDays} day(s) ago`, color: 'border-red-500 bg-red-50 text-red-700' };
    }
    if (diffDays === 0) {
      return { text: 'Expires today', color: 'border-red-500 bg-red-50 text-red-700' };
    }
    if (diffDays <= 3) {
      return { text: `Expires in ${diffDays} day(s)`, color: 'border-yellow-500 bg-yellow-50 text-yellow-700' };
    }
    return { text: `Expires on ${expiry.toLocaleDateString()}`, color: 'border-green-500 bg-green-50 text-green-700' };
  };

  const { text: expiryText, color: expiryColor } = getExpiryInfo();
  
  return (
    <div className={`flex items-center justify-between p-3 rounded-md border-l-4 transition-shadow hover:shadow-md ${expiryColor || 'border-gray-200 bg-gray-50'}`}>
      <div>
        <p className="font-semibold text-brand-brown">{item.name}</p>
        {expiryText && <p className={`text-sm font-medium ${expiryColor.split(' ')[2]}`}>{expiryText}</p>}
      </div>
      <button 
        onClick={() => onRemove(item.id)}
        className="p-2 rounded-full text-gray-400 hover:bg-red-100 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        aria-label={`Remove ${item.name}`}
      >
        <TrashIcon className="h-5 w-5" />
      </button>
    </div>
  );
});
