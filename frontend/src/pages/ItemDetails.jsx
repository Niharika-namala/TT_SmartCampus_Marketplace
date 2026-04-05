import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchItem();
  }, [id]);

  const fetchItem = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/items/${id}`);
      setItem(res.data);
    } catch (err) {
      setError('Item not found');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsSold = async () => {
    try {
      await api.put(`/items/${id}/sold`);
      fetchItem(); 
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await api.delete(`/items/${id}`);
        navigate(user?.role === 'ROLE_ADMIN' ? '/admin' : '/dashboard');
      } catch (err) {
        alert('Failed to delete item');
      }
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div></div>;
  if (error || !item) return <div className="text-center py-20 text-gray-500">{error || 'Item not found'}</div>;

  const isOwner = user && user.id === item.user?.id;
  const isAdmin = user && user.role === 'ROLE_ADMIN';
  const isSold = item.status === 'SOLD';

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2">
        
        <div className="bg-gray-100 relative aspect-square md:aspect-auto">
          <img 
            src={item.imageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(item.title)}&background=random&size=800`} 
            alt={item.title} 
            className={`w-full h-full object-cover ${isSold ? 'grayscale opacity-80' : ''}`}
          />
          {isSold && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm">
              <span className="text-white font-bold text-2xl tracking-widest px-6 py-3 border-4 border-white rounded-xl transform -rotate-12 shadow-2xl">
                SOLD OUT
              </span>
            </div>
          )}
        </div>

        <div className="p-8 flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <span className="bg-brand-50 text-brand-700 px-3 py-1 rounded-full text-sm font-semibold">{item.category}</span>
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">{item.condition}</span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">{item.title}</h1>
          <p className="text-4xl font-bold text-brand-600 mb-8">${parseFloat(item.price).toFixed(2)}</p>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-600 whitespace-pre-wrap leading-relaxed">{item.description}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-8">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Seller Information</h3>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-lg">
                {item.user?.name?.charAt(0) || '?'}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{item.user?.name || 'Unknown User'}</p>
                {user ? (
                  <p className="text-sm text-brand-600 font-medium">{item.user?.email}</p>
                ) : (
                  <p className="text-sm text-gray-400 italic">Login to view contact info</p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-auto space-y-3">
            {!isOwner && !isAdmin && !isSold && user && (
              <a href={`mailto:${item.user?.email}?subject=Interested in your item: ${item.title}`} className="btn-primary w-full text-center block shadow-brand-500/30">
                Contact Seller
              </a>
            )}

            {!user && !isSold && (
              <button onClick={() => navigate('/login')} className="btn-primary w-full shadow-brand-500/30">
                Login to Contact Seller
              </button>
            )}

            {(isOwner || isAdmin) && (
              <div className="flex gap-3">
                {isOwner && !isSold && (
                  <button onClick={handleMarkAsSold} className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium transition-colors">
                    Mark as Sold
                  </button>
                )}
                <button onClick={handleDelete} className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 py-2 rounded-lg font-medium transition-colors border border-red-200">
                  Delete Listing
                </button>
              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}

export default ItemDetails;
