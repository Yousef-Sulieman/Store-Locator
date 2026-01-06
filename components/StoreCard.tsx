
import React from 'react';
import { Store } from '../types';

interface StoreCardProps {
  store: Store;
}

const StoreCard: React.FC<StoreCardProps> = ({ store }) => {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div className="flex-1">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{store.name}</h3>
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium">
            {store.city}
          </span>
          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
            {store.neighborhood}
          </span>
        </div>
        {store.addressDetails && (
          <p className="mt-2 text-gray-500 text-sm leading-relaxed">
            {store.addressDetails}
          </p>
        )}
      </div>
      
      <a
        href={store.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-colors shadow-lg shadow-blue-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1 1 15 0Z" />
        </svg>
        <span>الاتجاهات</span>
      </a>
    </div>
  );
};

export default StoreCard;
