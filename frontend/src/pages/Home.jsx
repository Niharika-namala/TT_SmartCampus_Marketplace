import { useState, useEffect } from 'react';
import api from '../utils/api';
import ItemCard from '../components/ItemCard';

function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  const categories = ['Books', 'Gadgets', 'Hostel', 'Lab Equipment'];

  useEffect(() => {
    fetchItems();
  }, [search]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const url = search ? `/items?search=${search}` : '/items';
      const res = await api.get(url);
      setItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = categoryFilter 
    ? items.filter(item => item.category === categoryFilter)
    : items;

  return (
    <div>
      <div 
        className="py-16 mb-12 text-center max-w-5xl mx-auto rounded-3xl border border-white/20 shadow-2xl shadow-brand-900/40 relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: 'linear-gradient(to right, rgba(49, 46, 129, 0.85), rgba(99, 102, 241, 0.7)), url("/hero-bg.png")' }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          <span className="text-white drop-shadow-lg">
            Smart Campus
          </span>
          <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-teal-200 drop-shadow-md">
            Marketplace
          </span>
        </h1>
        <p className="text-brand-50 text-lg md:text-2xl mb-12 w-4/5 mx-auto leading-relaxed font-medium drop-shadow-md">
          The brilliant way to buy, sell, or rent items exclusively within your college campus.
        </p>
        <div className="relative max-w-2xl mx-auto px-6">
          <input 
            type="text" 
            placeholder="Search for textbooks, gadgets, or hostel essentials..." 
            className="w-full pl-6 pr-14 py-4 rounded-full text-gray-900 bg-white border-2 border-transparent focus:outline-none focus:ring-4 focus:ring-cyan-300/40 shadow-2xl transition-all text-lg font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="absolute right-8 top-1/2 transform -translate-y-1/2 p-2.5 bg-gradient-to-r from-cyan-400 to-teal-300 text-brand-900 rounded-full hover:scale-105 transition-all shadow-lg cursor-pointer">
            <svg className="w-6 h-6 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </button>
        </div>
      </div>

      <div className="flex overflow-x-auto space-x-3 mb-8 pb-2 scrollbar-hide">
        <button 
          onClick={() => setCategoryFilter('')}
          className={`whitespace-nowrap px-4 py-2 rounded-full font-medium transition-colors ${!categoryFilter ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
        >
          All Items
        </button>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-medium transition-colors ${categoryFilter === cat ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-pulse">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-gray-200 w-full aspect-[4/3] rounded-xl"></div>
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-100 shadow-sm">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
          <h3 className="text-lg font-medium text-gray-900">No items found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your search or category filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
