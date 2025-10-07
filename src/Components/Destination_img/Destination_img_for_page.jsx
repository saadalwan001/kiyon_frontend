import React, { useState, useEffect } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import { attractionService } from "../../services/attractionService";

const DesSection = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [visibleCount, setVisibleCount] = useState(8);
  const initialCount = 8;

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

  const handleToggle = () => {
    if (visibleCount >= destinations.length) {
      setVisibleCount(initialCount);
    } else {
      setVisibleCount((prev) => Math.min(prev + 4, destinations.length));
    }
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "/images/default-destination.jpg";
    if (imagePath.startsWith("http")) return imagePath;
    return `${
      import.meta.env.VITE_API_BASE_URL?.replace("/api", "") ||
      "http://localhost:8000"
    }${imagePath}`;
  };

  const allVisible = visibleCount >= destinations.length;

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

  if (error) {
    return (
      <section className="text-center relative py-12 px-4 md:px-12 mb-[80px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center text-red-600">
              <p>{error}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="text-center relative py-12 px-4 md:px-12 mb-[80px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-8">
          {destinations.slice(0, visibleCount).map((dest) => (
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

              {/* Dark overlay for hover effect */}
              <div className="absolute inset-0 bg-gray-900/20 transition-opacity duration-500 group-hover:bg-opacity-50"></div>

              {/* Title */}
              <h3
                className="absolute left-5 bottom-5 font-['Playfair_Display'] text-[24px] md:text-[28px] leading-tight text-white z-10
                           transition-transform duration-300 group-hover:translate-y-[-100px]"
              >
                {dest.title}
              </h3>

              {/* Hover Content */}
              <div
                className="absolute bottom-0 left-0 w-full bg-black/50 text-white p-5 pt-0 transform translate-y-full 
                           group-hover:translate-y-0 transition-transform duration-300"
              >
                <p className="font-['barlow'] text-[16px] leading-[24px] mb-3 text-left line-clamp-3">
                  {dest.description}
                </p>
                <div className="flex items-center gap-3 font-['barlow'] font-medium text-[15px]">
                  Discover More
                  <span className="w-7 h-7 bg-green-500 rounded-full flex items-center justify-center">
                    <ArrowRight size={14} className="text-white" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Load More / Show Less Button */}
        <div className="mt-6 flex flex-col items-center">
          <div className="w-1/2 border-b border-gray-300 mb-4"></div>

          <button
            onClick={handleToggle}
            className="flex items-center gap-2 text-lg text-gray-700 font-bold hover:text-gray-900 transition-colors focus:outline-none font-['barlow']"
          >
            {allVisible ? "Show Less" : "Load More"}{" "}
            <ArrowDown
              size={20}
              className={`transition-transform duration-300 ${
                allVisible ? "rotate-180" : "rotate-0"
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default DesSection;
