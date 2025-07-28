import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { X, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const colorMap: { [key: string]: string } = {
  "/portfolio/cover_full_branding.webp": "#FFD902",
  "/portfolio/cover_graphic_content.webp": "#1716C3",
  "/portfolio/cover_product_shoot.webp": "#FF0088",
  "/portfolio/cover_video_content.webp": "#000000",
  "/portfolio/cover_wellness_portfolio.webp": "#2B352D",
};

const portfolioItems = [
  { coverImage: "/portfolio/cover_full_branding.webp", portfolioImage: "/portfolio/full_branding.webp", title: "Dash Lemon - Full Branding", caption: "Dash Lemon is an up-and-coming lemonade brand that wanted a fresh and lively identity to capture its youthful energy. This full branding project encompassed logo design, color palette, packaging design, and marketing collateral. Every aspect of the brand was created to reflect the refreshing and energizing nature of the product, from the vibrant packaging to the cheerful, modern logo. The result is a cohesive brand identity that stands out on the shelf and connects with its target audience, embodying the essence of a fun, refreshing lemonade experience." },
  { coverImage: "/portfolio/cover_graphic_content.webp", portfolioImage: "/portfolio/graphic_content.webp", title: "Graphic Design & Illustration", caption: "This project combines custom graphic design and illustration to create a unique visual identity for various brands. From hand-drawn illustrations to sleek, modern logos, each design reflects the personality and values of the brand it represents. Whether it’s a whimsical illustration for a coffee brand or a more minimalist logo for a wellness spa, each piece of artwork is crafted with the brand’s vision in mind. This project demonstrates the versatility of graphic design and illustration, showing how these two elements can seamlessly come together to create memorable, standout branding." },
  { coverImage: "/portfolio/cover_product_shoot.webp", portfolioImage: "/portfolio/product_shoot.webp", title: "Product Photography Collection", caption: "This product photography collection captures the essence of various brands, including Dash Coffee, Palpitate, Burnt Manila, W Coffee, Dash Espresso, and more. The collection was designed to showcase the unique qualities of each product, whether it’s the steaming hot cups of coffee or the elegant design of the Palpitate coffee shop. The photos were styled and shot to not only highlight the product but also evoke emotions and connect with the brand’s audience. Each image tells the story of the brand’s values and identity, all while highlighting the craftsmanship and care that goes into each product." },
  { coverImage: "/portfolio/cover_video_content.webp", portfolioImage: "/portfolio/video_content.webp", title: "Burnt Manila - Video Content", caption: "Burnt Manila, a growing coffee shop brand, wanted to connect with their community through authentic user-generated content (UGC). The video content features real customers enjoying their coffee, sharing their experiences, and expressing what makes Burnt Manila special. These UGC videos capture the genuine love for the brand, from the first sip of coffee to the cozy atmosphere of the café. By showcasing real stories and emotions, this video package helped Burnt Manila build a deeper connection with its customers, making their brand more relatable and engaging." },
  { coverImage: "/portfolio/cover_wellness_portfolio.webp", portfolioImage: "/portfolio/wellness_portfolio.webp", title: "Beauty Project - Wellness Spa", caption: "Beauty Project, a wellness spa aiming to provide high-end relaxation experiences, needed a brand identity that would convey luxury, professionalism, and elegance. This project involved creating a modern and sophisticated logo, social media content, and promotional materials that matched the serene, calming atmosphere of the spa. The design was focused on clean lines, soft tones, and a minimalist approach, reflecting the spa’s commitment to quality service and a tranquil experience. The final branding speaks to those seeking rejuvenation, with each element crafted to evoke a sense of calm and luxury." },
];

function ImageModal({ image, title, caption, onClose }: { image: string; title: string; caption: string; onClose: () => void; }) {
  return (
    <motion.div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-md" 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      onClick={onClose}
    >
      <div 
        className="relative p-6 bg-white rounded-lg shadow-lg max-w-5xl w-full max-h-[90vh] h-auto overflow-y-auto m-4 sm:m-8" 
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-2 text-gray-600 hover:text-gray-800 focus:outline-none z-10" 
          aria-label="Close image modal"
        >
          <X className="w-6 h-6" />
        </button>
        <div className="w-full h-full flex justify-center items-center">
          <Image 
            src={image} 
            alt={title} 
            layout="intrinsic" 
            width={2400} 
            height={1800} 
            className="object-contain w-full max-h-[80vh] rounded-lg" 
          />
        </div>
        <div className="p-6 text-center">
          <h3 className="text-3xl font-bold text-gray-900">{title}</h3>
          <div className="mt-4 max-h-40 overflow-y-auto px-2 text-gray-600">{caption}</div>
        </div>
      </div>
    </motion.div>
  );
}


export function Portfolio() {
  const [selectedItem, setSelectedItem] = useState<{ image: string; title: string; caption: string } | null>(null);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  // Disable body scrolling when the modal is open
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    // Clean up the effect when the modal is closed or the component unmounts
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedItem]);
  
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto text-center mb-12">
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-[#FE5900] to-[#FF006E]">
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }} className="text-transparent bg-clip-text font-semibold text-white font-medium text-xl">
              Our Work
            </span>
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Bringing Ideas to Life</h2>
          <p className="text-xl text-gray-600">Explore our creative portfolio across different design disciplines</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-center">
          {portfolioItems.map((item, index) => (
            <motion.div key={index} className="relative w-full h-64 rounded-lg overflow-hidden shadow-md cursor-pointer" onClick={() => setSelectedItem({ image: item.portfolioImage, title: item.title, caption: item.caption })} whileHover={{ scale: 1.05 }}
              onMouseEnter={() => setHoveredItem(item.coverImage)} onMouseLeave={() => setHoveredItem(null)}>
              <div className="w-full h-full relative">
                {hoveredItem === item.coverImage ? (
                  <div className="absolute inset-0" style={{ backgroundColor: colorMap[item.coverImage] }} />
                ) : (
                  <Image src={item.coverImage} alt={item.title} fill style={{ objectFit: 'cover' }} className="rounded-lg" />
                )}
              </div>
              <motion.div initial={{ opacity: 0 }} whileHover={{ opacity: 1 }} className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-white text-center p-4 rounded-lg">
                <h3 className="text-xl font-bold">{item.title}</h3>
              </motion.div>
            </motion.div>
          ))}
        </div>
        
        {/* Full Portfolio Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          className="text-center mt-12"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-[#FE5900] to-[#FF006E] text-white hover:from-[#FF006E] hover:to-[#FE5900] px-8 py-6 text-lg transform transition-all duration-300 hover:scale-105 shadow-lg"
            onClick={() => window.open("https://ovrflw.my.canva.site/portfolio", "_blank")}
          >
            View Full Portfolio
            <ExternalLink className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
      {selectedItem && <ImageModal image={selectedItem.image} title={selectedItem.title} caption={selectedItem.caption} onClose={() => setSelectedItem(null)} />}
    </section>
  );
}
