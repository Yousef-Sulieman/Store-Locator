
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100 py-6 px-4 mb-8">
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">نقاط البيع المعتمدة</h1>
        <p className="text-gray-500 max-w-md">ابحث عن أقرب متجر إليك للحصول على منتجاتنا بكل سهولة</p>
      </div>
    </header>
  );
};

export default Header;
