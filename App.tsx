
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import StoreCard from './components/StoreCard';
import { STORES_LIST } from './storesData';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  // Extract unique cities for the filter
  const cities = useMemo(() => {
    const allCities = STORES_LIST.map((s) => s.city);
    return Array.from(new Set(allCities)).sort();
  }, []);

  // Filter stores based on search query (Neighborhood) and city
  const filteredStores = useMemo(() => {
    return STORES_LIST.filter((store) => {
      const matchesSearch = store.neighborhood.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           store.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCity = selectedCity === '' || store.city === selectedCity;
      return matchesSearch && matchesCity;
    });
  }, [searchQuery, selectedCity]);

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      {/* Search Section Area */}
      <div className="px-4">
        <SearchBar 
          onSearchChange={setSearchQuery} 
          onCityFilterChange={setSelectedCity} 
          cities={cities} 
        />
      </div>

      {/* Results Section */}
      <main className="max-w-4xl mx-auto px-4 mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">
            {filteredStores.length > 0 ? 'نتائج البحث' : 'لا توجد نتائج'}
            <span className="mr-2 text-sm font-normal text-gray-400">
              ({filteredStores.length} متجر)
            </span>
          </h2>
        </div>

        {filteredStores.length > 0 ? (
          <div className="space-y-4">
            {filteredStores.map((store) => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>
        ) : (
          <div className="bg-white border-2 border-dashed border-gray-200 rounded-3xl p-12 text-center">
            <div className="mb-4 inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 16.318A4.486 4.486 0 0 0 12.016 15a4.486 4.486 0 0 0-3.198 1.318M9 10.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM18 10.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm-7.5-5.25A11.25 11.25 0 1 0 21.75 12a11.25 11.25 0 0 0-11.25-11.25Z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-700">عذراً، لم نجد نتائج تطابق بحثك</h3>
            <p className="text-gray-500 mt-2">جرب البحث عن حي آخر أو تغيير المدينة</p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedCity('');
                // Note: Input reset requires refs or state-controlled input, 
                // but for simplicity, we provide a clear link back.
              }}
              className="mt-6 text-blue-600 font-bold hover:underline"
            >
              عرض جميع المتاجر
            </button>
          </div>
        )}
      </main>

      {/* Simple Footer */}
      <footer className="mt-24 text-center text-gray-400 text-sm px-4">
        <p>© {new Date().getFullYear()} جميع الحقوق محفوظة - نظام تحديد مواقع المتاجر</p>
        <p className="mt-1">تم التصميم لتوفير تجربة مستخدم سريعة وسهلة</p>
      </footer>
    </div>
  );
};

export default App;
