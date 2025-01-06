"use client";

import { motion } from "framer-motion";
import { CategoryButtons, categories } from "./portfolio/category-buttons";
import { PortfolioGrid } from "./portfolio/portfolio-grid";
import { useAutoCycle } from "./portfolio/use-auto-cycle";

export function Portfolio() {
  const { activeIndex, isAutoPlaying, setActive } = useAutoCycle(
    categories.map(c => c.id),
    5000 // Cycle every 5 seconds
  );

  const activeCategory = categories[activeIndex].id;

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <div className="inline-block mb-6 px-4 py-1.5 bg-gray-900 rounded-full">
            <span className="bg-gradient-to-r from-[#FE5900] to-[#FF006E] text-transparent bg-clip-text font-medium">
              Our Work
            </span>
          </div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Bringing Ideas to Life
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Explore our creative portfolio across different design disciplines
          </p>

          <CategoryButtons
            activeCategory={activeCategory}
            onSelect={(id) => setActive(categories.findIndex(c => c.id === id))}
            isAutoPlaying={isAutoPlaying}
          />
        </motion.div>

        <PortfolioGrid activeCategory={activeCategory} />
      </div>
    </section>
  );
}