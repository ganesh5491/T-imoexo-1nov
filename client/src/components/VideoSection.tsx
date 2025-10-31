import { useEffect, useState } from "react";
import Video from "../assets/video.mp4";

const VideoSection = () => {
  const [showText, setShowText] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowText(false), 3000); // Hide text after 3 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-green-50 flex flex-col items-center">
      <div className="text-center mb-12">
         <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
                See T-imoexo <span className="bg-linear-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">In Action</span>
            </h2>
       
       
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
          Discover how we simplify international trade for manufacturers,
          buyers, and sellers across the globe
        </p>
      </div>

      {/* Video Container (smaller) */}
      <div className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-50vh object-cover"
          src={Video}
          autoPlay
          loop
          muted
          playsInline
        />

        {/* Fading text overlay */}
        {showText && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 transition-opacity duration-1000 animate-fadeOut">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Company Overview Video
            </h3>
            <p className="text-sm sm:text-base text-gray-200">
              Watch how T-imoexo connects businesses worldwide
            </p>
          </div>
        )}

        {/* Decorative blur elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-600/30 rounded-full blur-xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-green-600/30 rounded-full blur-xl" />

        {/* Optional subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px)
            `,
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12 max-w-6xl">
        <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-blue-200 hover:border-blue-600 transition-colors">
          <div className="text-4xl mb-3">🏭</div>
          <h3 className="text-lg sm:text-xl font-bold text-blue-600 mb-2">
            For Manufacturers
          </h3>
          <p className="text-sm sm:text-base text-gray-600">
            Access global markets with our efficient export processes and worldwide network
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-blue-200 hover:border-green-600 transition-colors">
          <div className="text-4xl mb-3">🌍</div>
          <h3 className="text-lg sm:text-xl font-bold text-green-600 mb-2">
            For International Buyers
          </h3>
          <p className="text-sm sm:text-base text-gray-600">
            Source quality products from India with complete transparency and support
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-blue-200 hover:border-blue-600 transition-colors sm:col-span-2 md:col-span-1">
          <div className="text-4xl mb-3">📈</div>
          <h3 className="text-lg sm:text-xl font-bold text-blue-600 mb-2">
            For International Sellers
          </h3>
          <p className="text-sm sm:text-base text-gray-600">
            Establish your products in the thriving Indian market with our expertise
          </p>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
