import React from "react";

const DecorativeElements = () => {
  return (
    <>
      {/* Clock Icon */}
      <div className="absolute top-4 sm:top-8 left-4 sm:left-8 w-10 h-10 sm:w-12 sm:h-12 bg-yellow-400 rounded-lg flex items-center justify-center shadow-lg">
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>

      {/* Flame Icon */}
      <div className="absolute top-4 sm:top-8 right-4 sm:right-8 w-6 h-6 sm:w-8 sm:h-8 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
        <svg
          className="w-4 h-4 sm:w-5 sm:h-5 text-white"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
            clipRule="evenodd"
          />
        </svg>
      </div>

      {/* Curved Arrow - Hidden on mobile */}
      <div className="hidden sm:block absolute bottom-16 right-8">
        <svg
          className="w-12 h-12 sm:w-16 sm:h-16 text-yellow-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7l5 5m0 0l-5 5m5-5H6"
            strokeDasharray="5,5"
          />
        </svg>
      </div>

      {/* Floating Dots - Responsive positioning */}
      <div className="absolute top-16 sm:top-20 left-1/4 w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full"></div>
      <div className="absolute top-24 sm:top-32 right-1/4 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-yellow-400 rounded-full"></div>
      <div className="absolute bottom-24 sm:bottom-32 left-1/3 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-400 rounded-full"></div>
      <div className="absolute bottom-16 sm:bottom-20 right-1/3 w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full"></div>
      <div className="absolute top-32 sm:top-40 right-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-300 rounded-full"></div>
    </>
  );
};

export default DecorativeElements;
