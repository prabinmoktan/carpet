"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown, CheckCircle, Truck, RotateCcw, Shield, Lock, Mail, Phone, MapPin } from "lucide-react";
import TitleHeader from "@/app/(public)/ui/TitleHeader/TitleHeader";
import AnimateParagraph from "@/app/(public)/ui/AnimateParagraph/AnimateParagraph";

const faqs = [
  {
    category: "Shipping & Delivery",
    items: [
      {
        question: "Do you offer free shipping?",
        answer: "Yes, we offer free worldwide shipping on all orders over QAR 500. For orders below QAR 500, a flat shipping rate of QAR 50 applies. All orders are carefully packaged and insured during transit.",
      },
      {
        question: "How long does delivery take?",
        answer: "Delivery times vary by location: Qatar (2-3 business days), GCC countries (5-7 business days), International (7-14 business days). You'll receive tracking information once your order ships.",
      },
      {
        question: "Is my order insured during shipping?",
        answer: "Yes, all orders are fully insured during transit. If your item arrives damaged or is lost during shipping, we&apos;ll replace it at no additional cost.",
      },
      {
        question: "Do you ship internationally?",
        answer: "Yes, we ship worldwide to over 50 countries. Customs duties and taxes may apply depending on your country's regulations and are the responsibility of the recipient.",
      },
    ],
  },
  {
    category: "Quality & Authenticity",
    items: [
      {
        question: "Are your rugs authentic and handmade?",
        answer: "Yes, every rug in our collection is 100% authentic and handcrafted by master artisans. Each piece comes with a certificate of authenticity detailing its origin, materials, and craftsmanship.",
      },
      {
        question: "What is your quality assurance process?",
        answer: "Every rug undergoes a rigorous 27-point inspection before shipping. We examine knot density, dye quality, structural integrity, and overall craftsmanship. If your item arrives damaged or incorrect, we&apos;ll replace it at no cost.",
      },
      {
        question: "Do your rugs come with a certificate of authenticity?",
        answer: "Yes, every rug over QAR 1,000 comes with a certificate of authenticity detailing its origin, materials, knot count, age (for vintage pieces), and artisan information.",
      },
    ],
  },
  {
    category: "Returns & Exchanges",
    items: [
      {
        question: "What is your return policy?",
        answer: "We offer a 30-day return policy for unused items in their original condition. Returns are free for damaged or incorrect items. For change-of-mind returns, a restocking fee of 15% applies, and return shipping is the customer's responsibility.",
      },
      {
        question: "How do I initiate a return or exchange?",
        answer: "Contact our support team at returns@luxerugs.com or use the return portal in your account dashboard. We'll provide a return authorization and shipping label within 24 hours.",
      },
      {
        question: "Can I exchange my rug for a different size or design?",
        answer: "Yes, exchanges are welcome within 30 days of delivery. Simply initiate a return for your current item and place a new order for your preferred piece. We'll waive the restocking fee for exchanges.",
      },
      {
        question: "What if my rug arrives damaged?",
        answer: "If your rug arrives damaged, please contact us within 48 hours with photos of the damage and packaging. We'll arrange a free replacement and provide a prepaid return label for the damaged item.",
      },
    ],
  },
  {
    category: "Payment & Security",
    items: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept major credit cards (Visa, Mastercard, American Express), Apple Pay, Google Pay, and bank transfers. All payments are processed securely through Stripe.",
      },
      {
        question: "Is my payment information secure?",
        answer: "Yes, we use Stripe's PCI DSS Level 1 certified payment processing. We never store your full card details on our servers. All transactions are encrypted with TLS 1.3.",
      },
      {
        question: "Do you offer payment plans?",
        answer: "Yes, we offer flexible payment plans through our partners for orders over QAR 2,000. Choose from 3, 6, or 12-month installments at checkout.",
      },
    ],
  },
  {
    category: "Care & Maintenance",
    items: [
      {
        question: "How do I clean my handmade rug?",
        answer: "For regular maintenance, vacuum gently without a beater bar. For spills, blot immediately with a clean cloth. Professional cleaning is recommended every 12-18 months. Avoid harsh chemicals and steam cleaning.",
      },
      {
        question: "Can I use a rug pad?",
        answer: "Yes, we highly recommend using a quality rug pad. It prevents slipping, adds cushioning, extends the life of your rug, and protects your floors.",
      },
      {
        question: "How do I store my rug?",
        answer: "Roll the rug (don't fold) with the pile facing inward. Wrap in breathable cotton or muslin, not plastic. Store in a cool, dry place away from direct sunlight and moisture.",
      },
    ],
  },
];

const FAQPage = () => {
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
            <span className="text-sm font-semibold text-amber-700">Frequently Asked Questions</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-stone-950"
          >
            Frequently Asked Questions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground font-light mt-6 max-w-2xl mx-auto"
          >
            Find answers to common questions about our products, shipping, returns, and more.
          </motion.p>
        </motion.div>

        {/* FAQ Categories */}
        <div className="max-w-4xl mx-auto">
          {faqs.map((category, catIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              className="mb-16"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mb-6"
              >
                <h2 className="font-serif text-2xl md:text-3xl font-medium text-stone-950 mb-2">
                  {category.category}
                </h2>
                <div className="w-16 h-0.5 bg-amber-600 rounded-full" />
              </motion.div>

              <div className="space-y-3">
                {category.items.map((faq, itemIndex) => (
                  <FAQItem 
                    key={faq.question} 
                    question={faq.question} 
                    answer={faq.answer} 
                    delay={itemIndex * 0.05}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-muted-foreground mb-6">Still have questions? We're here to help.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-amber-600 text-white font-semibold text-base hover:bg-amber-700 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
            >
              Contact Us
            </Link>
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white border border-stone-200 hover:border-amber-300 hover:bg-amber-50 text-stone-700 font-semibold text-base transition-all duration-300"
            >
              Live Chat
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FAQItem = ({ question, answer, delay = 0 }: { question: string; answer: string; delay?: number }) => {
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
          <svg className="w-5 h-5 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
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

export default FAQPage;