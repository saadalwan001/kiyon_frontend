import React, { useState, useEffect } from "react";
import { Clock, ArrowRight, ArrowDown } from "lucide-react";
import Navigation from "./Components/client_navbar";
import Footer from "./Components/Footer";
import { packageService } from "./services/packageService";

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [, setTotalPages] = useState(1);
  const [showAll, setShowAll] = useState(false);

  const perPage = 3;

  useEffect(() => {
    fetchPackages();
  }, [currentPage, showAll]);

  const fetchPackages = async () => {
    try {
      setLoading(true);
      const data = await packageService.getPaginatedPackages(
        currentPage,
        showAll ? 100 : perPage
      );

      setPackages(data.data || []);
      setTotalPages(data.last_page || 1);
      setError(null);
    } catch (err) {
      setError("Failed to load packages. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = () => {
    setShowAll(!showAll);
    setCurrentPage(1);
  };

  const truncateWords = (text, wordLimit) => {
    const words = text.split(" ");
    return words.length > wordLimit
      ? words.slice(0, wordLimit).join(" ") + "..."
      : text;
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "/Packages/Packages_cover.jpg";
    if (imagePath.startsWith("http")) return imagePath;
    return `${
      import.meta.env.VITE_API_BASE_URL?.replace("/api", "") ||
      "http://localhost:8000"
    }${imagePath}`;
  };

  if (loading) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading packages...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center text-red-600">
            <p>{error}</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navigation />
      <section
        className="h-screen bg-cover bg-center flex flex-col items-center justify-center text-center px-4 mb-[80px]"
        style={{ backgroundImage: "url('/Packages/Packages_cover.jpg')" }}
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg font-['Playfair_Display']">
          Explore the Beauty of Sri Lanka
        </h1>
        <h2 className="mt-4 text-xl md:text-2xl text-white max-w-2xl drop-shadow-md font-['barlow']">
          From mountains to beaches, Sri Lanka inspires unforgettable
          adventures.
        </h2>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <a
                key={pkg.id}
                href={`/package/${pkg.id}`}
                className="block bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden group"
              >
                <div className="p-2">
                  <img
                    src={getImageUrl(pkg.main_image)}
                    alt={pkg.title}
                    className="rounded-xl w-full h-48 object-cover"
                    onError={(e) => {
                      e.target.src = "/Packages/Packages_cover.jpg";
                    }}
                  />
                </div>

                <div className="p-4 space-y-3">
                  <h3 className="text-xl font-semibold text-gray-800 group-hover:text-green-600">
                    {pkg.title}
                  </h3>

                  <div className="flex items-center text-gray-500 text-sm gap-2">
                    <Clock size={16} />
                    <span>
                      {pkg.total_days} {pkg.total_days === 1 ? "Day" : "Days"}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm">
                    {truncateWords(pkg.description, 15)}
                  </p>

                  <div className="flex items-center gap-2 text-green-600 font-medium mt-2">
                    <span>See More</span>
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center">
            <div className="w-1/2 border-b border-gray-300 mb-4"></div>

            <button
              onClick={handleToggle}
              className="flex items-center gap-2 text-lg text-gray-700 font-bold hover:text-gray-900 transition-colors focus:outline-none font-['barlow']"
            >
              {showAll ? "Show Less" : "Load More"}
              <ArrowDown
                size={20}
                className={`transition-transform duration-300 ${
                  showAll ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
