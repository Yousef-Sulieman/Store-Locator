
import React from 'react';

interface SearchBarProps {
  onSearchChange: (value: string) => void;
  onCityFilterChange: (value: string) => void;
  cities: string[];
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearchChange, onCityFilterChange, cities }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 -mt-16 relative z-10 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Search by Neighborhood */}
        <div className="relative">
          <label htmlFor="search" className="block text-sm font-semibold text-gray-700 mb-2">
            ابحث باسم الحي
          </label>
          <div className="relative">
            <input
              type="text"
              id="search"
              placeholder="مثال: حي الياسمين..."
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pr-12 pl-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-gray-800"
            />
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Filter by City */}
        <div>
          <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-2">
            اختر المدينة
          </label>
          <select
            id="city"
            onChange={(e) => onCityFilterChange(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-gray-800 appearance-none"
          >
            <option value="">جميع المدن</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
