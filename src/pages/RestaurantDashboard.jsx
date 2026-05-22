import React from 'react';
import { useNavigate } from 'react-router-dom';

const RestaurantDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10 font-sans text-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-orange-600 tracking-tight">Manage Your Business</h1>
          <button 
            onClick={handleLogout}
            className="bg-white border-2 border-gray-200 text-gray-700 hover:border-orange-500 hover:text-orange-500 px-6 py-2.5 rounded-full font-medium transition-all shadow-sm"
          >
            Logout
          </button>
        </div>
        
        {/* Stats Row Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 animate-pulse flex flex-col justify-between h-32">
              <div className="h-4 bg-orange-50 rounded w-1/3 mb-2"></div>
              <div className="h-10 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart/Orders Area Skeleton */}
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-pulse h-[500px] flex flex-col">
            <div className="h-6 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="flex-1 w-full bg-gray-50 rounded-2xl border border-gray-100"></div>
          </div>

          {/* Sidebar / Active Orders Skeleton */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-pulse h-[500px] flex flex-col">
            <div className="h-6 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="space-y-4 flex-1 overflow-hidden">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-full h-24 bg-gray-50 rounded-xl border border-gray-100 p-4 flex flex-col justify-between">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="flex justify-between">
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-4 bg-orange-100 rounded w-1/4"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDashboard;
