"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { RotateCcw, Box, CheckCircle, Mail, Truck } from "lucide-react";
import TitleHeader from "@/app/(public)/ui/TitleHeader/TitleHeader";
import AnimateParagraph from "@/app/(public)/ui/AnimateParagraph/AnimateParagraph";
import Button from "@/app/(public)/ui/Button/Button";

const returnStepsData = [
  {
    number: "01",
    icon: RotateCcw,
    title: "Request Return",
    description: "Log into your account or contact our support team to initiate a return request within 30 days of delivery.",
  },
  {
    number: "02",
    icon: Box,
    title: "Package Securely",
    description: "Roll the rug (don't fold) with the pile facing inward. Use the original packaging or request a return box from us.",
  },
  {
    number: "03",
    icon: Truck,
    title: "Ship Back",
    description: "Use the prepaid return label we provide. Drop off at any authorized carrier location. We'll track the return.",
  },
  {
    number: "04",
    icon: CheckCircle,
    title: "Refund or Exchange",
    description: "Once received and inspected, we'll process your refund or ship your exchange within 3-5 business days.",
  },
];

const returnPolicy = [
  {
    title: "Return Window",
    description: "30 days from delivery date for unused items in original condition with all tags and packaging.",
  },
  {
    title: "Condition Requirements",
    description: "Items must be unused, unwashed, and in original condition with all original tags, packaging, and certificates.",
  },
  {
    title: "Free Returns",
    description: "Free return shipping for damaged, defective, or incorrect items. Change-of-mind returns: 15% restocking fee + return shipping.",
  },
  {
    title: "Exchanges Welcome",
    description: "Exchanges are free within 30 days. No restocking fee for exchanges - just pay any price difference.",
  },
  {
    title: "Refund Timeline",
    description: "Refunds processed within 3-5 business days after we receive and inspect the returned item.",
  },
  {
    title: "Non-Returnable Items",
    description: "Custom orders, personalized items, and final sale items cannot be returned unless damaged or incorrect.",
  },
];

function ReturnPolicyItem({ policy, index }: { policy: typeof returnPolicy[0]; index: number }) {
  return (
    <motion.div
      key={policy.title}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="p-6 md:p-8 rounded-2xl bg-white border border-stone-100 hover:border-amber-200 hover:shadow-xl hover:shadow-emerald-100 transition-all duration-500"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
          <CheckCircle className="h-6 w-6 text-amber-600" />
        </div>
        <div>
          <h3 className="font-semibold text-stone-950 text-lg md:text-xl mb-2">{policy.title}</h3>
          <p className="text-muted-foreground leading-relaxed">{policy.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

function ReturnSteps() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="max-w-5xl mx-auto mb-20"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {returnStepsData.map((step, index) => (
          <motion.article
            key={step.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="group relative p-6 md:p-8 rounded-2xl bg-white border border-stone-100 hover:border-amber-200 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-700"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl" aria-hidden="true" />
            
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-linear-to-r group-hover:w-full transition-all duration-500" style={{ background: "linear-gradient(90deg, #f59e0b, #d97706)" }} aria-hidden="true" />
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500" style={{ background: "linear-gradient(135deg, #f59e0b20, #f59e0b10)" }}>
                  <step.icon className="h-8 w-8 text-amber-600" strokeWidth={1.5} />
                </div>
                <div className="absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ borderColor: "#f59e0b" }} aria-hidden="true" />
              </div>

              <span className="text-xs font-bold text-amber-600 tracking-widest uppercase mb-3 block">{step.number}</span>
              
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="font-semibold text-stone-950 text-lg md:text-xl mb-2"
              >
                {step.title}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="text-muted-foreground leading-relaxed text-sm md:text-base"
              >
                {step.description}
              </motion.p>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}

function ExchangePolicy() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="max-w-5xl mx-auto"
    >
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-amber-50 to-amber-100 px-6 py-4 md:px-8 md:py-6 border-b border-amber-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/50 flex items-center justify-center">
              <RotateCcw className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-medium text-stone-950">Easy Exchanges</h2>
              <p className="text-stone-600 text-sm mt-0.5">Not the perfect fit? We make exchanges simple and free.</p>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-stone-950 text-lg">Exchange Benefits</h3>
              <ul className="space-y-3">
                {[
                  "Free exchange shipping within 30 days",
                  "No restocking fees for exchanges",
                  "Pay only the price difference if upgrading",
                  "Priority processing for exchange requests",
                  "Dedicated support for size/style changes",
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3 text-stone-600">
                    <CheckCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-stone-950 text-lg">How It Works</h3>
              <ol className="space-y-3">
                {[
                  "Request an exchange through your account or contact support",
                  "We'll send a prepaid return label for your item",
                  "Choose your replacement — same item different size, or a different style",
                  "We ship your exchange as soon as we receive your return",
                  "Pay any price difference or receive a refund for the balance",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-stone-600">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-100 text-amber-600 text-sm font-bold flex items-center justify-center">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-stone-100">
            <Button
              variant="primary"
              className="w-full md:w-auto"
              title="Start an Exchange"
              firstIcon={<Mail className="h-4 w-4" />}
              onClick={() => window.open("/contact", "_self")}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const ReturnsExchangesPage = () => {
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
            <span className="text-sm font-semibold text-amber-700">Returns & Exchanges</span>
          </div>
          <TitleHeader title="Returns & Exchanges" className="text-3xl md:text-4xl lg:text-5xl" />
          <AnimateParagraph
            paragraph="We want you to love your Sanaa Ya Dawiya rug. If something isn't right, we're here to make it easy."
          />
        </motion.div>

        {/* Return Policy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-5xl mx-auto mb-20"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6">
              <span className="text-sm font-semibold text-amber-700">Our Return Policy</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-stone-950 mb-4">
              Shop with Confidence
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Every rug is crafted with care. If it doesn&apos;t meet your expectations, our 30-day return policy has you covered.
            </p>
          </div>

          <div className="space-y-6">
            {returnPolicy.map((policy, index) => (
              <ReturnPolicyItem key={policy.title} policy={policy} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Return Steps */}
        <ReturnSteps />

        {/* Exchange Policy */}
        <ExchangePolicy />

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-5xl mx-auto mt-20"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6">
              <span className="text-sm font-semibold text-amber-700">Frequently Asked Questions</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-stone-950 mb-4">
              Still Have Questions?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Find answers to common questions about our returns and exchanges process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: "What items are eligible for return?",
                a: "Items must be unused, unwashed, and in original condition with all original tags, packaging, and certificates. Custom orders and personalized items are non-returnable unless damaged or incorrect."
              },
              {
                q: "How long do I have to return an item?",
                a: "You have 30 days from the delivery date to initiate a return for eligible items."
              },
              {
                q: "Who pays for return shipping?",
                a: "Free return shipping for damaged, defective, or incorrect items. For change-of-mind returns, a 15% restocking fee plus return shipping applies."
              },
              {
                q: "How long do refunds take?",
                a: "Refunds are processed within 3-5 business days after we receive and inspect the returned item."
              },
              {
                q: "Can I exchange for a different rug?",
                a: "Yes! Exchanges are free within 30 days. No restocking fee for exchanges — just pay any price difference if upgrading."
              },
              {
                q: "What if my rug arrives damaged?",
                a: "Contact us within 48 hours of delivery with photos. We'll arrange a free return and replacement at no cost to you."
              },
            ].map((faq, index) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white rounded-2xl border border-stone-100 p-6 hover:border-amber-200 hover:shadow-lg transition-all duration-300"
              >
                <h4 className="font-semibold text-stone-950 mb-2">{faq.q}</h4>
                <p className="text-stone-600">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trust Signals */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="max-w-5xl mx-auto mt-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: RotateCcw, title: "30-Day Returns", desc: "Risk-free shopping with our generous return window" },
              { icon: Truck, title: "Free Exchange Shipping", desc: "No cost to swap for the perfect size or style" },
              { icon: CheckCircle, title: "Quality Guaranteed", desc: "Every rug inspected before it reaches your door" },
            ].map((signal, index) => (
              <motion.div
                key={signal.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="text-center p-6 md:p-8 rounded-2xl bg-white border border-stone-100 hover:border-amber-200 hover:shadow-xl transition-all duration-500"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-amber-50 flex items-center justify-center">
                  <signal.icon className="h-8 w-8 text-amber-600" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-stone-950 text-lg mb-2">{signal.title}</h3>
                <p className="text-stone-600">{signal.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ReturnsExchangesPage;