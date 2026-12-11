"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Clock, Calendar, BookOpen, Heart, Share2, ArrowRight, Star } from "lucide-react";

import { inspirationPosts } from "@/app/constant";
import TitleHeader from "../../ui/TitleHeader/TitleHeader";
import AnimateParagraph from "../../ui/AnimateParagraph/AnimateParagraph";
import Button from "../../ui/Button/Button";

const categories = [
  { name: "All", slug: "all" },
  { name: "Design Tips", slug: "design-tips" },
  { name: "Style Guide", slug: "style-guide" },
  { name: "Color Theory", slug: "color-theory" },
  { name: "Care & Maintenance", slug: "care-maintenance" },
  { name: "Cultural Heritage", slug: "cultural-heritage" },
];

const Page = () => {
  const [activeCategory, setActiveCategory] = React.useState("all");
  const [filteredPosts, setFilteredPosts] = React.useState(inspirationPosts);

  React.useEffect(() => {
    if (activeCategory === "all") {
      setFilteredPosts(inspirationPosts);
    } else {
      setFilteredPosts(
        inspirationPosts.filter(
          (post) => post.category.toLowerCase().replace(/\s+/g, "-") === activeCategory
        )
      );
    }
  }, [activeCategory]);

  return (
    <section className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-stone-50 via-amber-50/30 to-stone-50" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KPGcgZmlxsbD0iI2Y1OWUwYiIgZmlsbC1vcGFjaXR5PSIwLjAzIj4KPHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTQgdjRoLTR2Mmg0djQ2aDI2LTRoLTR2LTRoLTR2LTR6em0wLTMwVjBoLTJ2NGgtNHYwYWMwZDQ2LTQyeiIgLz4KPC9nPjwvZz4KPC9zdm4%3D')" style={{ opacity: 0.5 }} />
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6"
          >
            <span className="text-sm font-semibold text-amber-700">Design Inspiration</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-stone-950 tracking-tight leading-[1.1] mb-6"
          >
            Design Inspiration <br />
            <span className="font-medium">For Your Space</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="text-lg md:text-xl lg:text-xl font-light text-stone-600 leading-relaxed mb-10 max-w-3xl mx-auto"
          >
            Discover expert tips, style guides, and creative ideas to transform your home with handcrafted rugs. From layering techniques to color psychology, explore the art of rug styling.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-amber-50 border border-amber-100"
          >
            <span className="text-sm font-semibold text-amber-700">{filteredPosts.length} Articles & Guides</span>
          </motion.div>
        </div>
      </motion.section>

      {/* Category Filter */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="py-12 md:py-16 bg-white"
      >
        <div className="md:px-10 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto"
          >
            {categories.map((category) => (
              <motion.button
                key={category.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                onClick={() => setActiveCategory(category.slug)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === category.slug
                    ? "bg-amber-600 text-white shadow-lg shadow-amber-500/30"
                    : "bg-stone-50 text-stone-700 hover:bg-amber-50 hover:text-amber-700 border border-stone-100"
                }`}
              >
                {category.name}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Featured Article */}
      {filteredPosts.length > 0 && filteredPosts[0] && (
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="py-16 md:py-24 bg-stone-50"
        >
          <div className="md:px-10 px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="mb-12"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 mb-4">
                <Star className="h-4 w-4 text-emerald-600" />
                <span className="text-sm font-semibold text-emerald-700">Featured Article</span>
              </div>
            </motion.div>

            <motion.article
              key={filteredPosts[0].id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <Link
                href={`/inspiration/${filteredPosts[0].id}`}
                className="block group"
                aria-label={`Read ${filteredPosts[0].title}`}
              >
                <div className="relative h-80 md:h-96 lg:h-[500px]">
                  <div className="absolute inset-0" style={{ background: filteredPosts[0].image }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
                  <div className="absolute inset-0 flex items-end p-8 md:p-12">
                    <div className="relative z-10 max-w-3xl">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex items-center gap-3 mb-4"
                      >
                        <span className="px-3 py-1.5 rounded-full bg-amber-500/90 text-white text-xs font-semibold uppercase tracking-wider">
                          {filteredPosts[0].category}
                        </span>
                        <div className="flex items-center gap-2 text-white/80 text-sm">
                          <Calendar className="h-4 w-4" />
                          <span>{filteredPosts[0].date}</span>
                          <div className="w-px h-4 bg-white/30 mx-2" />
                          <Clock className="h-4 w-4" />
                          <span>{filteredPosts[0].readTime}</span>
                        </div>
                      </motion.div>

                      <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-white leading-[1.2] mb-4 group-hover:text-amber-300 transition-colors"
                      >
                        {filteredPosts[0].title}
                      </motion.h2>

                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="text-white/90 text-lg md:text-xl leading-relaxed mb-6 max-w-2xl"
                      >
                        {filteredPosts[0].excerpt}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="flex items-center gap-6 text-white/70 text-sm"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                            <span className="text-white font-semibold text-sm">
                              {filteredPosts[0].author.split(" ").map(n => n[0]).join("")}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium">{filteredPosts[0].author}</p>
                            <p className="text-xs">Interior Designer</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 ml-auto group-hover:gap-4 transition-all duration-300">
                          <span className="font-medium">Read Article</span>
                          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          </div>
        </motion.section>
      )}

      {/* Articles Grid */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="py-16 md:py-24 bg-white"
      >
        <div className="md:px-10 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center mb-16 md:mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6">
              <span className="text-sm font-semibold text-amber-700">Latest Articles</span>
            </div>
            <TitleHeader title="All Inspiration" className="text-3xl md:text-4xl lg:text-5xl" />
            <AnimateParagraph
              paragraph="Explore our complete collection of design guides, style tips, and expert insights for creating beautiful spaces with handcrafted rugs."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredPosts.slice(1).map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group relative bg-white rounded-2xl border border-stone-100 overflow-hidden hover:border-amber-200 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-700"
              >
                <Link
                  href={`/inspiration/${post.id}`}
                  className="block"
                  aria-label={`Read ${post.title}`}
                >
                  <div className="relative h-56 md:h-64">
                    <div className="absolute inset-0" style={{ background: post.image }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/10 to-transparent group-hover:from-stone-950/90 transition-all duration-500" />
                    <div className="absolute inset-0 flex items-end p-6">
                      <span className="px-3 py-1.5 rounded-full bg-amber-500/90 text-white text-xs font-semibold uppercase tracking-wider group-hover:bg-amber-400 transition-colors">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-stone-500 mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h3 className="font-serif text-xl md:text-2xl font-medium text-stone-950 mb-3 leading-tight group-hover:text-amber-600 transition-colors duration-300">
                      {post.title}
                    </h3>

                    <p className="text-stone-600 leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                          <span className="text-amber-600 font-semibold text-sm">
                            {post.author.split(" ").map(n => n[0]).join("")}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-stone-900 text-sm">{post.author}</p>
                          <p className="text-xs text-stone-400">Interior Designer</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-amber-600 font-semibold text-sm group-hover:gap-4 transition-all duration-300">
                        <span>Read More</span>
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>

          {filteredPosts.length <= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-center py-16"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-stone-100 flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-stone-400" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-stone-950 mb-2">No articles found</h3>
              <p className="text-stone-600 mb-6">Try selecting a different category or check back soon for new content.</p>
              <Button
                variant="primary"
                title="Show All Articles"
                firstIcon={<ChevronRight className="h-4 w-4" />}
                onClick={() => setActiveCategory("all")}
                className="w-full md:w-auto"
              />
            </motion.div>
          )}
        </div>
      </motion.section>

      {/* Newsletter CTA */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="py-20 md:py-32 bg-gradient-to-b from-amber-50 via-white to-amber-50"
      >
        <div className="md:px-10 px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-amber-100 flex items-center justify-center">
              <Heart className="h-8 w-8 text-amber-600" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-stone-950 mb-6">
              Never Miss an Inspiration
            </h2>
            <p className="text-stone-600 text-lg mb-8 max-w-xl mx-auto">
              Join our community of design enthusiasts. Get the latest articles, styling tips, and exclusive rug guides delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-4 rounded-xl bg-white border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-stone-950 placeholder:text-stone-400 transition-all"
                required
              />
              <Button
                type="submit"
                variant="primary"
                title="Subscribe"
                firstIcon={<ChevronRight className="h-4 w-4" />}
                className="whitespace-nowrap px-8"
              />
            </form>
            <p className="text-stone-500 text-sm mt-4">
              No spam, unsubscribe anytime. <a href="/privacy" className="text-amber-600 hover:text-amber-700 underline">Privacy Policy</a>
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer Trust Bar */}
      <section className="py-12 bg-white border-t border-stone-100">
        <div className="md:px-10 px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Heart, label: "Curated by Experts", desc: "Handpicked design insights" },
              { icon: Star, label: "Award-Winning Guides", desc: "Recognized for quality content" },
              { icon: Share2, label: "Community Driven", desc: "Loved by 50K+ readers" },
              { icon: BookOpen, label: "Always Free", desc: "No paywalls, ever" },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-4"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-amber-50 flex items-center justify-center">
                  <item.icon className="h-6 w-6 text-amber-600" strokeWidth={1.5} />
                </div>
                <h4 className="font-semibold text-stone-950 mb-1">{item.label}</h4>
                <p className="text-sm text-stone-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default Page;