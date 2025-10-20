import React from "react";
import ayamBakarImage from "../assets/img/ayam-bakar.png";

const CourierCard = () => {
  return (
    <div className="bg-gray-100 rounded-2xl p-4 shadow-lg backdrop-blur-sm">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
          <svg
            className="w-6 h-6 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 text-sm">Ahmad Suryadi</h3>
          <p className="text-gray-600 text-xs">Kurir Makanan</p>
        </div>
        <button className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

const MenuItemCard = () => {
  return (
    <div className=" rounded-2xl p-4 shadow-lg backdrop-blur-sm">
      <div className="flex flex-col items-center space-y-3">
        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200">
          <img
            src={ayamBakarImage}
            alt="Ayam Bakar"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="text-center">
          <h3 className="font-bold text-gray-900 text-sm">Ayam Bakar</h3>
          <div className="flex items-center justify-center space-x-1 mt-1">
            {[...Array(4)].map((_, i) => (
              <svg
                key={i}
                className="w-3 h-3 text-yellow-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <svg
              className="w-3 h-3 text-gray-300"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <p className="text-red-600 font-bold text-sm mt-1">Rp17.000</p>
        </div>
      </div>
    </div>
  );
};

const OverlayCards = () => {
  return (
    <div className="absolute bottom-0 left-0 right-0 flex flex-col sm:flex-row justify-between items-end px-2 sm:px-4 pb-2 sm:pb-4 space-y-2 sm:space-y-0 sm:space-x-4">
      <CourierCard />
      <MenuItemCard />
    </div>
  );
};

export default OverlayCards;
