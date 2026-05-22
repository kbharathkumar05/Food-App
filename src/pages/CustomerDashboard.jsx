import React from 'react';
import { useNavigate } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';

const mockRestaurants = [
  {
    id: 1,
    name: 'Burger & Co.',
    category: 'American',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    deliveryTime: '20-30',
    deliveryFee: 1.99,
  },
  {
    id: 2,
    name: 'Sushi Master',
    category: 'Japanese',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    deliveryTime: '30-45',
    deliveryFee: 0,
  },
  {
    id: 3,
    name: 'Pizza Heaven',
    category: 'Italian',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    deliveryTime: '25-40',
    deliveryFee: 2.99,
  },
  {
    id: 4,
    name: 'Taco Fiesta',
    category: 'Mexican',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
    rating: 4.5,
    deliveryTime: '15-25',
    deliveryFee: 0.99,
  },
  {
    id: 5,
    name: 'Healthy Greens',
    category: 'Vegan',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    deliveryTime: '20-35',
    deliveryFee: 1.49,
  },
  {
    id: 6,
    name: 'Spice Route',
    category: 'Indian',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    rating: 4.4,
    deliveryTime: '35-50',
    deliveryFee: 3.49,
  }
];

const CustomerDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10 font-sans text-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Browse Local Flavors</h1>
          <button 
            onClick={handleLogout}
            className="bg-white border-2 border-gray-200 text-gray-700 hover:border-orange-500 hover:text-orange-500 px-6 py-2.5 rounded-full font-medium transition-all shadow-sm"
          >
            Logout
          </button>
        </div>
        
        {/* Search and Filters Skeleton */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 mb-8">
          <div className="h-12 bg-gray-100 rounded-xl w-full md:w-2/3 animate-pulse"></div>
          <div className="h-12 bg-gray-100 rounded-xl w-full md:w-1/3 animate-pulse"></div>
        </div>

        {/* Categories Skeleton */}
        <div className="flex gap-4 overflow-x-auto pb-4 mb-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-12 w-32 bg-orange-100/50 rounded-full flex-shrink-0 animate-pulse"></div>
          ))}
        </div>

        {/* Restaurants Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
