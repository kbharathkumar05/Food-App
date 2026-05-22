import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const mockMenuData = {
  1: {
    name: 'Burger & Co.',
    items: [
      { id: 101, name: 'Classic Cheeseburger', description: 'Juicy beef patty with melted cheese, lettuce, and tomato.', price: 9.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80' },
      { id: 102, name: 'Bacon Double Burger', description: 'Two beef patties, crispy bacon, cheddar cheese, and BBQ sauce.', price: 12.99, image: 'https://images.unsplash.com/photo-1594212202875-8495a022b78b?auto=format&fit=crop&w=800&q=80' },
      { id: 103, name: 'French Fries', description: 'Crispy golden fries with a side of ketchup.', price: 3.99, image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  2: {
    name: 'Sushi Master',
    items: [
      { id: 201, name: 'Spicy Tuna Roll', description: 'Fresh tuna with spicy mayo and cucumber.', price: 11.99, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80' },
      { id: 202, name: 'Salmon Nigiri', description: 'Two pieces of fresh salmon over seasoned rice.', price: 8.99, image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  default: {
    name: 'Delicious Food',
    items: [
      { id: 999, name: 'Chef Special', description: 'Our signature dish made with fresh ingredients.', price: 15.99, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80' }
    ]
  }
};

const Menu = () => {
  const { id } = useParams();
  const [restaurantMenu, setRestaurantMenu] = useState(null);

  useEffect(() => {
    // Simulate fetching data based on ID
    const menu = mockMenuData[id] || mockMenuData.default;
    setRestaurantMenu(menu);
  }, [id]);

  if (!restaurantMenu) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-12">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <Link to="/customer-dashboard" className="text-gray-500 hover:text-orange-500 mr-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
              </svg>
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">{restaurantMenu.name} Menu</h1>
          </div>
          <div className="relative">
            <button className="text-gray-700 hover:text-orange-500 transition-colors p-2 relative group">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-orange-500 rounded-full">0</span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu Items */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurantMenu.items.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group">
              <div className="relative h-56 w-full overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full font-bold text-gray-900 shadow-sm">
                  ${item.price.toFixed(2)}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                <p className="text-gray-500 text-sm mb-6 flex-grow leading-relaxed">{item.description}</p>
                <button 
                  className="w-full bg-orange-50 hover:bg-orange-500 text-orange-600 hover:text-white py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center group-hover:shadow-md"
                  onClick={() => alert(`Added ${item.name} to cart!`)}
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                  </svg>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Menu;
