"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, MapPin, Clock, Users, Star, ArrowRight, Phone, Mail } from "lucide-react";
import TitleHeader from "@/app/(public)/ui/TitleHeader/TitleHeader";
import AnimateParagraph from "@/app/(public)/ui/AnimateParagraph/AnimateParagraph";
import Button from "@/app/(public)/ui/Button/Button";

const showroomInfo = {
  address: "Al Mirqab, Doha, Qatar",
  hours: "Daily 9:00 AM - 8:00 PM",
  phone: "+974 4444 5555",
  email: "showroom@sanaayadawiya.com",
};

const services = [
  {
    icon: "🛋️",
    title: "Personal Design Consultation",
    description: "Book a complimentary 60-minute session with our design experts to find the perfect rug for your space.",
    duration: "60 minutes",
  },
  {
    icon: "📏",
    title: "In-Home Consultation",
    description: "We visit your space to help you visualize the perfect rug size, color, and style for your room.",
    duration: "90 minutes",
  },
  {
    icon: "🎨",
    title: "Custom Design Service",
    description: "Work with our designers to create a completely bespoke rug — custom sizes, colors, patterns, and materials.",
    duration: "Custom timeline",
  },
  {
    icon: "📐",
    title: "Space Planning & Measurement",
    description: "Professional measurement service to ensure the perfect fit for your space.",
    duration: "30 minutes",
  },
];

const showroomFeatures = [
  {
    icon: "🏛️",
    title: "Elegant Showroom",
    description: "Experience our full collection in a beautifully designed space that feels like home.",
  },
  {
    icon: "☕",
    title: "Complimentary Refreshments",
    description: "Enjoy traditional Qatari coffee and dates while you browse our collection.",
  },
  {
    icon: "👨‍🎨",
    title: "Expert Design Consultants",
    description: "Our trained consultants are passionate about helping you find the perfect piece.",
  },
  {
    icon: "🚗",
    title: "Convenient Parking",
    description: "Free valet parking available for all showroom visitors.",
  },
];

const ShowroomPage = () => {
  return (
    <section className="min-h-screen bg-stone-50 py-20 md:py-32">
      <div className="md:px-10 px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-3xl mx-auto text-center mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6">
            <span className="text-sm font-semibold text-amber-700">Visit Us</span>
          </div>
          <TitleHeader title="Visit Our Showroom" className="text-3xl md:text-4xl lg:text-5xl" />
          <AnimateParagraph
            paragraph="Experience our collection in person. Our design consultants are ready to help you find the perfect rug for your space."
          />
        </motion.div>

        {/* Showroom Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-5xl mx-auto mb-16 md:mb-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <InfoCard
              icon={MapPin}
              title="Location"
              value={showroomInfo.address}
              subtitle="Al Mirqab, Doha, Qatar"
            />
            <InfoCard
              icon={Clock}
              title="Opening Hours"
              value={showroomInfo.hours}
              subtitle="Open daily, including weekends"
            />
            <InfoCard
              icon={Phone}
              title="Contact Us"
              value={showroomInfo.phone}
              subtitle="Call to book or inquire"
            />
            <InfoCard
              icon={Mail}
              title="Email Us"
              value={showroomInfo.email}
              subtitle="We respond within 24 hours"
            />
          </div>
        </motion.div>

        {/* Showroom Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-5xl mx-auto mb-16 md:mb-20"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6">
              <span className="text-sm font-semibold text-amber-700">Our Showroom Experience</span>
            </div>
            <TitleHeader title="Experience Our Showroom" className="text-3xl md:text-4xl lg:text-5xl" />
            <AnimateParagraph
              paragraph="Step into our elegant Doha showroom and experience the texture, color, and craftsmanship of our collection in person."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {showroomFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group relative p-6 md:p-8 rounded-2xl bg-white border border-stone-100 hover:border-amber-200 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-700"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl" />
                <div className="relative z-10 flex items-center gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl">{feature.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-950 text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-stone-600">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-5xl mx-auto mb-16 md:mb-20"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6">
              <span className="text-sm font-semibold text-amber-700">Our Services</span>
            </div>
            <TitleHeader title="Personalized Services" className="text-3xl md:text-4xl lg:text-5xl" />
            <AnimateParagraph
              paragraph="Enhance your showroom visit with our complimentary design services. Book in advance or walk in — our consultants are ready to help."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative p-6 md:p-8 rounded-2xl bg-white border border-stone-100 hover:border-amber-200 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-700"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{service.icon}</span>
                    <div>
                      <h3 className="font-semibold text-stone-950 text-lg mb-1">{service.title}</h3>
                      <span className="text-sm text-amber-600 font-medium">{service.duration}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>
                  <Link
                    href="/book-consultation"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-700 transition-colors"
                  >
                    Book This Service
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
              ))}
            </div>
        </motion.div>

        {/* Visit Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8 md:p-12">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-stone-950 mb-4">Visit Us Today</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              No appointment needed for browsing. For design consultations, we recommend booking ahead.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/book-consultation"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-amber-600 text-white font-semibold text-base hover:bg-amber-700 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
              >
                Book a Consultation
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(showroomInfo.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white border border-stone-200 hover:border-amber-300 hover:bg-amber-50 text-stone-700 font-semibold transition-all duration-300"
              >
                <MapPin className="h-5 w-5" />
                Get Directions
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const InfoCard = ({ icon: Icon, title, value, subtitle }: { icon: React.ComponentType<{ className?: string }>; title: string; value: string; subtitle: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay: 0.1 }}
    className="bg-white rounded-2xl border border-stone-100 p-6 hover:shadow-lg hover:border-amber-200 transition-all duration-300"
  >
    <div className="flex items-center gap-3 mb-3">
      <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
        <Icon className="h-5 w-5 text-amber-600" />
      </div>
      <h3 className="font-semibold text-stone-900">{title}</h3>
    </div>
    <p className="font-semibold text-stone-950 text-lg mb-1">{value}</p>
    <p className="text-sm text-stone-500">{subtitle}</p>
  </motion.div>
);

export default ShowroomPage;