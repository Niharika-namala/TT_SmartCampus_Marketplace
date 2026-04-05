import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';

function ItemCard({ item, onDeleteSuccess }) {
  const { user } = useContext(AuthContext);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isFading, setIsFading] = useState(false);

  const isSold = item.status === 'SOLD';
  // Check if logged-in user is the owner
  const isOwner = user && item.user && user.id === item.user.id;

  const handleDelete = async (e) => {
    e.preventDefault(); // Prevent the Link navigation!
    e.stopPropagation();

    // Confirmation popup
    if (window.confirm('Are you sure you want to completely delete this item?')) {
      try {
        setIsDeleting(true);
        
        // Backend API call with JWT interceptor handled natively
        await api.delete(`/items/${item.id}`);
        
        // Smooth fade-out animation before removal
        setIsFading(true);
        
        setTimeout(() => {
          if (onDeleteSuccess) {
            onDeleteSuccess(item.id);
          } else {
             // Fallback if no callback provided
             window.location.reload();
          }
        }, 400); // Wait for transition duration
      } catch (err) {
        alert('Failed to delete item. Please try again.');
        setIsDeleting(false);
      }
    }
  };
  
  return (
    <Link 
      to={`/items/${item.id}`} 
      className={`card-hover group relative transition-all duration-400 ease-out ${isFading ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}
    >
      <div className="relative h-48 sm:h-56 overflow-hidden bg-gray-100 flex-shrink-0">
        <img 
          src={item.imageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(item.title)}&background=random&size=400`} 
          alt={item.title} 
          className={`object-cover w-full h-full transition-transform duration-500 group-hover:scale-105 ${isSold ? 'grayscale opacity-70' : ''}`}
        />
        {isSold && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm z-10 transition-opacity">
            <span className="text-white font-bold tracking-wider px-4 py-2 border-2 border-white rounded-lg transform -rotate-[15deg] shadow-lg">
              SOLD OUT
            </span>
          </div>
        )}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-sm z-10">
          {item.condition}
        </div>
        {isOwner && (
          <button 
            onClick={handleDelete}
            disabled={isDeleting}
            className="absolute top-3 left-3 bg-red-100 hover:bg-red-200 text-red-600 px-3 py-1 rounded-full text-xs font-bold shadow-md z-20 transition-all flex items-center gap-1 border border-red-200"
          >
            {isDeleting ? '...' : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                Delete
              </>
            )}
          </button>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg text-gray-900 line-clamp-1 group-hover:text-brand-600 transition-colors">{item.title}</h3>
        </div>
        <p className="text-2xl font-bold text-gray-900 mb-3">${parseFloat(item.price).toFixed(2)}</p>
        <div className="mt-auto flex justify-between items-center text-sm text-gray-500">
          <span className="bg-gray-100 px-2.5 py-1 rounded-md line-clamp-1">{item.category}</span>
          
          <div className="flex items-center gap-2 relative z-20">
             <span className="font-medium group-hover:text-brand-600 transition-colors flex items-center gap-1 text-xs">
                Details <svg className="w-4 h-4 translate-y-[1px] transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
             </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ItemCard;
