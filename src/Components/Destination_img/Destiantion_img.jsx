import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Button from "@/Components/ui/Button.jsx";
import { attractionService } from "../../services/attractionService";

const DesSection = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 8;
  const gridRef = useRef(null);
  const startX = useRef(0);
  const isDragging = useRef(false);

  // Fetch destinations on mount
  useEffect(() => {
    fetchAttractions();
  }, []);

  const fetchAttractions = async () => {
    try {
      setLoading(true);
      const data = await attractionService.getAllAttractions();
      setDestinations(data || []);
      setError(null);
    } catch (err) {
      setError("Failed to load destinations. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(destinations.length / itemsPerPage);

  const nextPage = () =>
    setCurrentIndex((prev) => (prev < totalPages - 1 ? prev + 1 : 0));

  const prevPage = () =>
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : totalPages - 1));

  // Auto scroll every 6s
  useEffect(() => {
    if (destinations.length > 0) {
      const interval = setInterval(nextPage, 6000);
      return () => clearInterval(interval);
    }
  }, [destinations.length, totalPages]);

  // Fade transition
  useEffect(() => {
    if (gridRef.current) {
      gridRef.current.style.opacity = 0;
      setTimeout(() => {
        if (gridRef.current) gridRef.current.style.opacity = 1;
      }, 150);
    }
  }, [currentIndex]);

  const currentDestinations = destinations.slice(
    currentIndex * itemsPerPage,
    currentIndex * itemsPerPage + itemsPerPage
  );

  // Drag/swipe support
  const handleStart = (x) => {
    isDragging.current = true;
    startX.current = x;
  };

  const handleMove = (x) => {
    if (!isDragging.current) return;
    const diff = x - startX.current;
    if (diff > 100) {
      prevPage();
      isDragging.current = false;
    } else if (diff < -100) {
      nextPage();
      isDragging.current = false;
    }
  };

  const handleEnd = () => {
    isDragging.current = false;
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "/images/default-destination.jpg";
    if (imagePath.startsWith("http")) return imagePath;

    // Extract filename from the storage path
    const filename = imagePath.split("/").pop();
    const baseUrl =
      import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

    // Use the new image serving route
    return `${baseUrl}/attraction-image/${filename}`;
  };

  // Loading state
  if (loading) {
    return (
      <section className="text-center relative py-12 px-4 md:px-12 mb-[80px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading destinations...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="text-center relative py-12 px-4 md:px-12 mb-[80px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center text-red-600">
              <p>{error}</p>
              <button
                onClick={fetchAttractions}
                className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // No data state
  if (destinations.length === 0) {
    return (
      <section className="text-center relative py-12 px-4 md:px-12 mb-[80px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <p className="text-gray-600">
              No destinations available at the moment.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="text-center relative py-12 px-4 md:px-12 mb-[80px]">
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-opacity duration-700"
        ref={gridRef}
        onMouseDown={(e) => handleStart(e.clientX)}
        onMouseMove={(e) => handleMove(e.clientX)}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={(e) => handleStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        onTouchEnd={handleEnd}
      >
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-8">
          {currentDestinations.map((dest) => (
            <a
              key={dest.id}
              href={`/attraction/${dest.id}`}
              className="relative h-[400px] w-full rounded-xl overflow-hidden shadow-md group cursor-pointer transition-transform duration-300 hover:-translate-y-2"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{
                  backgroundImage: `url(${getImageUrl(dest.front_img)})`,
                }}
              >
                <img
                  src={getImageUrl(dest.front_img)}
                  alt={dest.title}
                  className="w-full h-full object-cover hidden"
                  onError={(e) => {
                    e.target.parentElement.style.backgroundImage =
                      "url('/images/default-destination.jpg')";
                  }}
                />
              </div>

              {/* Dark overlay for effect */}
              <div className="absolute inset-0 bg-gray-900/20 transition-opacity duration-500 group-hover:bg-opacity-50"></div>

              {/* Title - slides up on hover but stays above overlay content */}
              <h3
                className="absolute left-5 bottom-12 font-['Playfair_Display'] text-[24px] md:text-[28px] leading-tight text-white z-10
                           transition-transform duration-300 group-hover:translate-y-[-100px]"
              >
                {dest.title}
              </h3>

              {/* Hover Content - slides up */}
              <div
                className="absolute bottom-0 left-0 w-full bg-black/50 text-white p-5 pt-3 transform translate-y-full 
                           group-hover:translate-y-0 transition-transform duration-300"
              >
                <p className="font-['barlow'] text-[16px] leading-[24px] mb-3 text-left line-clamp-3">
                  {dest.description}
                </p>
                <div className="flex items-center gap-3 font-['barlow'] font-medium text-[15px]">
                  Discover More
                  <span className="w-7 h-7 button-color rounded-full flex items-center justify-center">
                    <ArrowRight size={14} className="text-white" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-end gap-4 mt-6">
          {/* Prev Button */}
          <button
            onClick={prevPage}
            disabled={currentIndex === 0}
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition
              ${
                currentIndex === 0
                  ? "bg-white border border-[#FF3A4B] text-gray-400 cursor-not-allowed"
                  : "button-color text-white"
              }`}
          >
            <ArrowLeft size={20} />
          </button>

          {/* Next Button */}
          <button
            onClick={nextPage}
            disabled={currentIndex === totalPages - 1}
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition
              ${
                currentIndex === totalPages - 1
                  ? "bg-white border border-[#FF3A4B] text-gray-400 cursor-not-allowed"
                  : "button-color text-white"
              }`}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      {/* Button */}
      <div className="mt-6 text-center">
        <Button text="SEE MORE" link="/Destination" size="text-xl" />
      </div>
    </section>
  );
};

export default DesSection;
