"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  MapPin as MapPinIcon,
  Loader2,
} from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import Button from "@/app/(public)/ui/Button/Button";
import AppText from "@/app/(public)/ui/AppText/AppText";
import AppTextArea from "@/app/(public)/ui/AppTextarea/AppTextarea";
import TitleHeader from "@/app/(public)/ui/TitleHeader/TitleHeader";
import AnimateParagraph from "@/app/(public)/ui/AnimateParagraph/AnimateParagraph";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    value: "hello@sanaayadawiya.com",
    description: "We respond within 24 hours",
    href: "mailto:hello@sanaayadawiya.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+974 4444 5555",
    description: "Mon-Fri 9am-6pm, Sat 10am-4pm",
    href: "tel:+97444445555",
  },
  {
    icon: MapPin,
    title: "Visit Our Showroom",
    value: "Al Mirqab, Doha, Qatar",
    description: "Open daily 9am-8pm",
    href: "https://maps.google.com/?q=Al+Mirqab,+Doha,+Qatar",
  },
];

const faqItems = [
  {
    question: "What are your business hours?",
    answer:
      "Our showroom is open daily from 9am to 8pm. Our customer service team is available Mon-Fri 9am-6pm and Saturday 10am-4pm.",
  },
  {
    question: "Do you offer virtual consultations?",
    answer:
      "Yes! We offer complimentary virtual design consultations. Book a 30-minute session with our design experts to help you choose the perfect rug for your space.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, Mastercard, Amex), Apple Pay, Google Pay, and bank transfers. We also offer installment plans for orders over QAR 2,000.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Yes, we ship worldwide. Free shipping on orders over QAR 500. Delivery times: Qatar 2-3 days, GCC 5-7 days, International 7-14 days.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return policy for unused items in original condition. Free returns for damaged or incorrect items. See our Returns page for full details.",
  },
  {
    question: "Do you offer custom rugs?",
    answer:
      "Yes! We offer custom rug services including custom sizes, colors, and designs. Contact our design team for a consultation and quote.",
  },
];

const ContactPage = () => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(
      z.object({
        name: z.string().min(2, "Name must be at least 2 characters"),
        email: z.string().email("Please enter a valid email address"),
        phone: z.string().optional(),
        subject: z.string().min(5, "Subject must be at least 5 characters"),
        message: z.string().min(10, "Message must be at least 10 characters"),
      })
    ),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
  }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success(
        "Message sent successfully! We'll get back to you within 24 hours."
      );
      reset();
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    }
  };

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
            <span className="text-sm font-semibold text-amber-700">
              Contact Us
            </span>
          </div>
          <TitleHeader
            title="Get in Touch"
          />
          <AnimateParagraph paragraph="We'd love to hear from you. Whether you have a question about our rugs, need design advice, or want to book a consultation, our team is here to help." />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12"
        >
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="group relative p-6 rounded-2xl bg-white border border-stone-100 hover:border-amber-200 hover:shadow-xl hover:shadow-amber-100 transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                  <div className="relative z-10 flex items-start gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <item.icon
                        className="h-6 w-6 text-amber-600"
                        strokeWidth={2}
                      />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {item.title}
                      </p>
                      <a
                        href={item.href}
                        className="font-semibold text-stone-900 text-base mt-0.5 block group-hover:text-amber-600 transition-colors"
                      >
                        {item.value}
                      </a>
                      <p className="text-xs text-stone-400 mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 md:p-8">
              <div className="mb-8">
                <h2 className="font-serif text-2xl md:text-3xl font-medium text-stone-950 mb-2">
                  Send Us a Message
                </h2>
                <p className="text-muted-foreground">
                  Have a question? We&apos;d love to hear from you. Fill out the form
                  and we&apos;ll get back to you within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Controller
                    control={control}
                    name="name"
                    render={({ field }) => (
                      <AppText
                        label="Name"
                        className=""
                        error={errors.name?.message}
                        placeholder="Your full name"
                        {...field}
                      />
                    )}
                  />
                  <Controller
                    control={control}
                    name="email"
                    render={({ field }) => (
                      <AppText
                        className=""
                        label="Email Address"
                        type="text"
                        error={errors.email?.message}
                        placeholder="your@email.com"
                        {...field}
                      />
                    )}
                  />
                </div>

                <Controller
                  control={control}
                  name="phone"
                  render={({ field }) => (
                    <AppText
                      label="Phone Number (Optional)"
                      className=""
                      type="text"
                      error={errors.phone?.message}
                      placeholder="+974 XXXX XXXX"
                      {...field}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="subject"
                  render={({ field }) => (
                    <AppText
                      label="Subject"
                      className=""
                      error={errors.subject?.message}
                      placeholder="What's this about?"
                      {...field}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="message"
                  render={({ field }) => (
                    <AppTextArea
                    className=""
                      label="Message"
                      error={errors.message?.message}
                      placeholder="Tell us how we can help you..."
                      rows={5}
                      {...field}
                    />
                  )}
                />
                <Button
                  type="submit"
                  variant="primary"
                  isLoading={isSubmitting}
                  title={isSubmitting ? "Sending..." : "Send Message"}
                  firstIcon={
                    isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />
                  }
                  className="w-full md:w-auto justify-center"
                  disabled={isSubmitting}
                />
              </form>
            </div>
          </motion.div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-20 md:px-10 px-6"
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="max-w-3xl mx-auto text-center mb-16 md:mb-20"
            >
              <TitleHeader title="Frequently Asked Questions" />
              <AnimateParagraph paragraph="Quick answers to common questions. Can't find what you're looking for? Contact us directly." />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
            >
              {faqItems?.map((faq, index) => (
                <FAQItem
                  key={faq.question}
                  question={faq.question}
                  answer={faq.answer}
                  delay={index * 0.1}
                />
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-20 text-center"
            >
              <div className="bg-amber-50 rounded-3xl p-8 md:p-12">
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="font-serif text-3xl md:text-4xl font-medium text-stone-950"
                >
                  Visit Our Showroom
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
                >
                  Experience our collection in person. Our design consultants
                  are ready to help you find the perfect rug.
                </motion.p>
                <Link
                  href="/showroom"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-amber-600 text-white font-semibold text-base hover:bg-amber-700 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
                >
                  Book a Visit
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FAQItem = ({
  question,
  answer,
  delay = 0,
}: {
  question: string;
  answer: string;
  delay?: number;
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-white rounded-xl border border-stone-100 overflow-hidden"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
        aria-expanded={isOpen}
      >
        <motion.p
          className="font-medium text-stone-900 text-lg pr-10"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {question}
        </motion.p>
        <motion.div
          className="flex-shrink-0 ml-4"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <svg
            className="w-5 h-5 text-stone-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </motion.div>
      </button>
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? "auto" : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-6 border-t border-stone-100">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: 0.1 }}
            className="text-stone-600 leading-relaxed"
          >
            {answer}
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ContactPage;
