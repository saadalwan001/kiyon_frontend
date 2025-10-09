import React, { useState, useEffect } from "react";
import { Clock, ArrowRight } from "lucide-react";
import Button from "./ui/Button";
import { packageService } from "../services/packageService";

const Attraction = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLatestPackages();
  }, []);

  const fetchLatestPackages = async () => {
    try {
      setLoading(true);
      const data = await packageService.getLatestPackages();
      // Get only first 3 packages
      setPackages(data.slice(0, 3) || []);
      setError(null);
    } catch (err) {
      setError("Failed to load packages. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const truncateWords = (text, wordLimit) => {
    const words = text.split(" ");
    return words.length > wordLimit
      ? words.slice(0, wordLimit).join(" ") + "..."
      : text;
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "/colombo.jpg";
    if (imagePath.startsWith("http")) return imagePath;
    return `${
      import.meta.env.VITE_API_BASE_URL?.replace("/api", "") ||
      "http://localhost:8000"
    }${imagePath}`;
  };

  return (
    <section className="relative mb-[80px]">
      {/* Background Section */}
      <div
        className="relative bg-cover bg-center h-[750px] flex flex-col items-center justify-center text-black "
        style={{ backgroundImage: `url('/Attraction_bg.jpg')` }}
      >
        <h2 className="text-2xl md:text-3xl font-['barlow'] font-medium mb-2 text-gray-800 mt-[-150px] secondary-text-gradient">
          Need To Explore
        </h2>
        <h1 className="text-4xl md:text-5xl font-['Playfair_Display'] leading-[60px] font-bold text-center px-4 gradient-text-animated">
          Our Travel Packages
        </h1>
        <span className="inline-block text-center w-[100px] h-1 bg-black mt-5"></span>
      </div>

      {/* Cards Grid overlapping the background */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-80 relative z-10">
        {loading ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FF3A4B] mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading packages...</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center text-red-600">
              <p>{error}</p>
              <button
                onClick={fetchLatestPackages}
                className="mt-4 px-6 py-2 bg-[#FF3A4B] text-white rounded-lg hover:bg-[#e5344a]"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : packages.length === 0 ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <p className="text-gray-600">
              No packages available at the moment.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((item) => (
              <a
                key={item.id}
                href={`/package/${item.id}`}
                className="block bg-white rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden group"
              >
                {/* Image */}
                <div className="p-2">
                  <img
                    src={getImageUrl(item.main_image)}
                    alt={item.title}
                    className="rounded-xl w-full h-48 object-cover"
                    onError={(e) => {
                      e.target.src = "/colombo.jpg";
                    }}
                  />
                </div>

                {/* Content */}
                <div className="p-4 space-y-3">
                  <h3 className="text-xl font-semibold para group-hover:text-[#FF3A4B]">
                    {item.title}
                  </h3>

                  <div className="flex items-center text-gray-500 text-sm gap-2">
                    <Clock size={16} />
                    <span>
                      {item.total_days} {item.total_days === 1 ? "Day" : "Days"}
                    </span>
                  </div>

                  <p className="para text-sm">
                    {truncateWords(item.description, 15)}
                  </p>

                  <div className="flex items-center gap-2 text-[#FF3A4B] font-medium mt-2">
                    <span>See More</span>
                    <span className="flex items-center justify-center w-6 h-6 rounded-full button-color">
                      <ArrowRight size={16} className="text-white" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Button */}
      <div className="mt-16 text-center">
        <Button text="SEE MORE" link="/Packages" size="text-xl" />
      </div>
    </section>
  );
};

export default Attraction;
