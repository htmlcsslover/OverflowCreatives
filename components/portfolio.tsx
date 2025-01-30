import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";

// Portfolio items with cover and portfolio images
const portfolioItems = [
  { coverImage: "/portfolio/cover_full_branding.webp", portfolioImage: "/portfolio/full_branding.webp", title: "Eco-friendly Brand Identity", caption: "Sustainable and clean branding design for green businesses." },
  { coverImage: "/portfolio/cover_graphic_content.webp", portfolioImage: "/portfolio/graphic_content.webp", title: "Modern Package Design", caption: "Minimalist and effective product packaging solutions." },
  { coverImage: "/portfolio/cover_product_shoot.webp", portfolioImage: "/portfolio/product_shoot.webp", title: "Character Illustrations", caption: "Unique hand-drawn illustrations for various brands." },
  { coverImage: "/portfolio/cover_video_content.webp", portfolioImage: "/portfolio/video_content.webp", title: "Tech Startup Rebrand", caption: "A complete visual identity overhaul for a startup." },
  { coverImage: "/portfolio/cover_wellness_portfolio.webp", portfolioImage: "/portfolio/wellness_portfolio.webp", title: "Social Media Kit", caption: "Engaging and modern social media graphics for digital marketing." },
];

// Modal for larger image preview

function ImageModal({
  image,
  title,
  caption,
  onClose,
}: {
  image: string;
  title: string;
  caption: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div
        className="relative p-6 bg-white rounded-lg shadow-lg max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal Close Button (no circle background) */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-white hover:text-gray-300 focus:outline-none z-10"
          aria-label="Close image modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Image */}
        <div className="w-full h-full relative">
          <Image
            src={image}
            alt={title}
            layout="responsive"
            width={2400}
            height={1800}
            className="object-contain w-full h-full rounded-lg"
          />
        </div>

        {/* Title and Caption */}
        <div className="p-6 text-center">
          <h3 className="text-3xl font-bold text-gray-900">{title}</h3>
          <p className="text-gray-600 mt-4">{caption}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function Portfolio() {
  const [selectedItem, setSelectedItem] = useState<{ image: string; title: string; caption: string } | null>(null);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          {/* New "Our Work" Design */}
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-[#FE5900] to-[#FF006E]">
            <span
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}
              className="text-transparent bg-clip-text font-semibold text-white font-medium text-xl"
            >
              Our Work
            </span>
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Bringing Ideas to Life</h2>
          <p className="text-xl text-gray-600">Explore our creative portfolio across different design disciplines</p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-center">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={index}
              className="relative w-full h-64 rounded-lg overflow-hidden shadow-md cursor-pointer"
              onClick={() => setSelectedItem({ image: item.portfolioImage, title: item.title, caption: item.caption })}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-full h-full relative">
                <Image
                  src={item.coverImage}
                  alt={item.title}
                  layout="fill" // Use fill to make sure the image covers the area fully
                  objectFit="cover" // Ensure the image covers the entire div
                  className="rounded-lg"
                />
              </div>

              {/* Hover overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-white text-center p-4 rounded-lg"
              >
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-sm mt-1">{item.caption}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      {selectedItem && <ImageModal image={selectedItem.image} title={selectedItem.title} caption={selectedItem.caption} onClose={() => setSelectedItem(null)} />}
    </section>
  );
}
