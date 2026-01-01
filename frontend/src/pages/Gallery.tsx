import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Image, Play, X } from "lucide-react";
import ApiService from "../services/api";

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [images, setImages] = useState<any[]>([]);
  const [videos, setVideos] = useState<any[]>([]);

  useEffect(() => {
    loadGallery();
    loadVideos();
  }, []);

  const loadGallery = async () => {
    try {
      const data = await ApiService.getGallery();
      setImages(data);
    } catch (error) {
      console.error("Error loading gallery:", error);
    }
  };

  const loadVideos = async () => {
    try {
      const data = await ApiService.getVideos();
      setVideos(data);
    } catch (error) {
      console.error("Error loading videos:", error);
    }
  };

  const categories = [
    { id: "all", name: "All" },
    { id: "workshop", name: "Workshop" },
    { id: "work", name: "Work Process" },
    { id: "before-after", name: "Before & After" },
    { id: "team", name: "Our Team" },
    { id: "customers", name: "Customers" },
  ];

  const [activeCategory, setActiveCategory] = useState("all");

  const filteredImages =
    activeCategory === "all"
      ? images
      : images.filter((img) => img.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>
          Gallery - AutoCare Ranchi | Workshop Photos & Service Videos
        </title>
        <meta
          name="description"
          content="View our workshop, service process, and customer cars at AutoCare Ranchi. See our work quality through photos and videos."
        />
        <meta
          name="keywords"
          content="car service photos, workshop gallery, before after car repair, ranchi garage photos"
        />
      </Helmet>

      <div className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">Gallery</h1>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Take a look at our modern workshop, skilled team at work, and the
            quality results we deliver for our customers in Ranchi.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeCategory === category.id
                    ? "bg-primary text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Images Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {filteredImages.map((image) => (
              <div
                key={image._id}
                className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow"
                onClick={() => setSelectedImage(image.url)}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-64 object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                    target.nextElementSibling?.classList.remove("hidden");
                  }}
                />
                <div className="bg-gray-200 h-64 hidden items-center justify-center">
                  <Image size={48} className="text-gray-400" />
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-white p-2 rounded-full">
                      <Image size={24} className="text-primary" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                  <p className="text-white text-sm">{image.title}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Videos Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">
              Service Videos
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video) => (
                <div
                  key={video._id}
                  className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  <video
                    src={video.url}
                    className="w-full h-48 object-cover"
                    controls
                    poster={video.thumbnail}
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                    <p className="text-white text-sm font-semibold">
                      {video.title}
                    </p>
                    <p className="text-white text-xs">{video.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Before & After Slider Section */}
          <div className="bg-gray-50 p-8 rounded-lg">
            <h2 className="text-3xl font-bold text-center mb-8">
              Before & After Results
            </h2>
            <p className="text-center text-gray-600 mb-8">
              See the transformation of cars after our professional service and
              repair work.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center">
                <h3 className="text-xl font-bold mb-4 text-red-600">
                  Before Repair
                </h3>
                <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                  <Image size={48} className="text-gray-400" />
                </div>
                <p className="mt-2 text-gray-600">Damaged engine components</p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-4 text-green-600">
                  After Repair
                </h3>
                <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                  <Image size={48} className="text-gray-400" />
                </div>
                <p className="mt-2 text-gray-600">
                  Fully restored and functional
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            >
              <X size={32} />
            </button>
            <div className="bg-gray-200 max-h-[80vh] flex items-center justify-center">
              <img
                src={selectedImage}
                alt="Gallery image"
                className="max-w-full max-h-full object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  target.nextElementSibling?.classList.remove("hidden");
                }}
              />
              <div className="hidden">
                <Image size={64} className="text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
