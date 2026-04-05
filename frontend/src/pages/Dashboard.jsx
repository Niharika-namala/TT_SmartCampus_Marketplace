import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import ItemCard from '../components/ItemCard';
import { AuthContext } from '../context/AuthContext';

function Dashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchMyItems();
  }, []);

  const fetchMyItems = async () => {
    try {
      setLoading(true);
      const res = await api.get('/items/me');
      setItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to permanently delete this listing?')) {
      try {
        await api.delete(`/items/${id}`);
        setItems(prev => prev.filter(item => item.id !== id));
      } catch (err) {
        alert('Failed to delete item');
      }
    }
  };

  const activeItems = items.filter(item => item.status === 'AVAILABLE');
  const soldItems = items.filter(item => item.status === 'SOLD');

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage your posted items</p>
        </div>
        <div className="flex gap-4">
          <div className="text-center px-4 border-r border-gray-200">
            <p className="text-sm text-gray-500 font-medium">Active</p>
            <p className="text-2xl font-bold text-brand-600">{activeItems.length}</p>
          </div>
          <div className="text-center px-4">
            <p className="text-sm text-gray-500 font-medium">Sold</p>
            <p className="text-2xl font-bold text-gray-900">{soldItems.length}</p>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <span className="w-2 h-6 bg-brand-500 rounded-full inline-block"></span>
          Active Listings
        </h2>
        {loading ? (
          <div className="text-gray-500 flex justify-center py-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div></div>
        ) : activeItems.length === 0 ? (
           <p className="text-gray-500 bg-white p-6 rounded-xl border border-gray-100">You have no active listings.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeItems.map(item => (
              <ItemCard key={item.id} item={item} onDeleteSuccess={handleDelete} />
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <span className="w-2 h-6 bg-gray-400 rounded-full inline-block"></span>
          Sold Items
        </h2>
        {loading ? null : soldItems.length === 0 ? (
           <p className="text-gray-500 bg-white p-6 rounded-xl border border-gray-100">You haven't sold any items yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {soldItems.map(item => (
              <ItemCard key={item.id} item={item} onDeleteSuccess={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
