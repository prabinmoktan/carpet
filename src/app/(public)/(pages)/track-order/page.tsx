"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Truck, CheckCircle, Clock, AlertCircle, MapPin, Mail, Phone, ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import Button from "@/app/(public)/ui/Button/Button";
import AppText from "@/app/(public)/ui/AppText/AppText";
import AppTextArea from "@/app/(public)/ui/AppTextarea/AppTextarea";
import TitleHeader from "@/app/(public)/ui/TitleHeader/TitleHeader";
import AnimateParagraph from "@/app/(public)/ui/AnimateParagraph/AnimateParagraph";

const trackingSteps = [
  { id: "confirmed", label: "Order Confirmed", icon: CheckCircle, description: "Your order has been confirmed and is being prepared." },
  { id: "processing", label: "Processing", icon: Clock, description: "Your rug is being carefully prepared and quality checked." },
  { id: "shipped", label: "Shipped", icon: Truck, description: "Your order is on its way. You'll receive tracking details via email." },
  { id: "delivered", label: "Delivered", icon: CheckCircle, description: "Your order has been delivered. Enjoy your new rug!" },
];

const mockOrder = {
  id: "ORD-2024-001234",
  status: "shipped",
  orderDate: "2024-01-15",
  estimatedDelivery: "2024-01-22",
  trackingNumber: "TRK-2024-001234-QAR",
  carrier: "DHL Express",
  items: [
    { name: "Persian Heritage Collection", qty: 1, price: 2850 },
    { name: "Nordic Minimal Runner", qty: 2, price: 1450 },
  ],
  shippingAddress: "Al Mirqab, Doha, Qatar",
  total: 5750,
};

function getStatusProgress(status: string) {
  const statuses = ["confirmed", "processing", "shipped", "delivered"];
  return statuses.indexOf(status) + 1;
}

const currentStep = getStatusProgress(mockOrder.status);

const InfoBox = ({ label, value }: { label: string; value: string }) => (
  <div className="bg-stone-50 rounded-xl p-4">
    <p className="text-xs font-medium text-stone-500 uppercase tracking-wider mb-1">{label}</p>
    <p className="font-semibold text-stone-950">{value}</p>
  </div>
);

const TrackOrderPage = () => {
  const [orderId, setOrderId] = useState("");
  const [searched, setSearched] = useState(false);
  const [found, setFound] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(
      z.object({
        orderId: z.string().min(5, "Please enter a valid order number"),
        email: z.string().email("Please enter a valid email address"),
      })
    ),
    defaultValues: {
      orderId: "",
      email: "",
    },
  });

  const onSubmit = async (data: { orderId: string; email: string }) => {
    setIsSubmitting(true);
    try {
      // Mock search - in reality this would call an API
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      if (data.orderId === mockOrder.id && data.email === "customer@example.com") {
        setFound(true);
        setSearched(true);
        toast.success("Order found!");
      } else {
        setFound(false);
        setSearched(true);
        toast.error("Order not found. Please check your order number and email.");
      }
    } catch {
      toast.error("Failed to search. Please try again.");
    } finally {
      setIsSubmitting(false);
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
            <span className="text-sm font-semibold text-amber-700">Track Your Order</span>
          </div>
          <TitleHeader title="Track Your Order" className="text-3xl md:text-4xl lg:text-5xl" />
          <AnimateParagraph
            paragraph="Enter your order number and email to track your shipment in real-time."
          />
        </motion.div>

        {/* Search Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-md mx-auto mb-16"
        >
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 md:p-8">
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-stone-950 mb-2 text-center">
              Track Your Order
            </h2>
            <p className="text-muted-foreground mb-6 text-center">
              Enter your order number and email to track your shipment
            </p>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-stone-700">
                  Order Number
                </label>
                <div className="relative">
                  <input
                    type="text"
                    {...register("orderId")}
                    placeholder="e.g., ORD-2024-001234"
                    className="w-full px-4 py-3 pl-10 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-stone-900 placeholder:text-stone-400 transition-all"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-400" />
                </div>
                {errors.orderId && (
                  <p className="text-sm text-red-500" role="alert">{errors.orderId.message}</p>
                )}
                <label className="block text-sm font-medium text-stone-700">
                  Email Address
                </label>
                <input
                  type="email"
                  {...register("email")}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-stone-900 placeholder:text-stone-400 transition-all"
                />
                {errors.email && (
                  <p className="text-sm text-red-500" role="alert">{errors.email.message}</p>
                )}
              </div>
              <Button
                type="submit"
                variant="primary"
                isLoading={isSubmitting}
                title={isSubmitting ? "Searching..." : "Track Order"}
                firstIcon={<Loader2 className="h-4 w-4 animate-spin" />}
                className="w-full py-4 rounded-xl bg-amber-600 text-white font-semibold text-base hover:bg-amber-700 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
                disabled={isSubmitting}
              />
            </form>
            
            <p className="text-xs text-stone-500 text-center mt-4">
              Demo: Use order <code className="font-mono bg-stone-100 px-1.5 py-0.5 rounded">ORD-2024-001234</code> and email <code className="font-mono bg-stone-100 px-1.5 py-0.5 rounded">customer@example.com</code>
            </p>
          </div>
        </motion.div>

        {/* Order Details (Mock) - shown after search */}
        {searched && found && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
              {/* Order Header */}
              <div className="bg-stone-50 border-b border-stone-100 px-6 py-4 md:px-8 md:py-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-stone-950">Order {mockOrder.id}</h2>
                    <p className="text-sm text-stone-500 mt-1">Placed on {new Date(mockOrder.orderDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                      mockOrder.status === "delivered" ? "bg-emerald-50 text-emerald-700" :
                      mockOrder.status === "shipped" ? "bg-blue-50 text-blue-700" :
                      mockOrder.status === "processing" ? "bg-amber-50 text-amber-700" :
                      "bg-stone-50 text-stone-700"
                    }`}>
                      {mockOrder.status.charAt(0).toUpperCase() + mockOrder.status.slice(1)}
                    </div>
                    <div className="text-sm text-stone-500">
                      Est. Delivery: {new Date(mockOrder.estimatedDelivery).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Tracker */}
              <div className="px-6 py-6 md:px-8 md:py-8">
                <div className="relative">
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-stone-200" />
                  <div className="flex items-center justify-between relative">
                    {trackingSteps.map((step, index) => {
                      const isActive = getStatusProgress(mockOrder.status) >= getStatusProgress(step.id);
                      const isCurrent = getStatusProgress(mockOrder.status) === getStatusProgress(step.id);
                      return (
                        <div key={step.id} className="flex flex-col items-center relative z-10">
                          <div className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                            isActive ? "bg-amber-600 text-white shadow-lg shadow-amber-500/30" : "bg-stone-100 text-stone-400"
                          } ${isCurrent ? "animate-pulse" : ""}`}>
                            <step.icon className="h-6 w-6" />
                          </div>
                          <div className="mt-3 text-center w-28">
                            <p className={`text-sm font-medium ${isActive ? "text-amber-600" : "text-stone-500"}`}>{step.label}</p>
                            <p className="text-xs text-stone-400 mt-0.5 truncate">{step.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {/* Progress line fill */}
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentStep - 1) / (trackingSteps.length - 1)) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                    className="absolute top-1/2 left-0 h-0.5 bg-amber-600 rounded-full -translate-y-1/2"
                    style={{ width: `${((currentStep - 1) / (trackingSteps.length - 1)) * 100}%` }}
                  />
                </div>
              </div>

              {/* Order Details */}
              <div className="border-t border-stone-100 px-6 py-6 md:px-8 md:py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <InfoBox label="Order Number" value={mockOrder.id} />
                  <InfoBox label="Tracking Number" value={mockOrder.trackingNumber} />
                  <InfoBox label="Carrier" value={mockOrder.carrier} />
                  <InfoBox label="Order Total" value={`QAR ${mockOrder.total.toLocaleString()}`} />
                </div>
              </div>

              {/* Items */}
              <div className="border-t border-stone-100 px-6 py-6 md:px-8 md:py-8">
                <h3 className="font-semibold text-stone-950 mb-4">Order Items</h3>
                <div className="space-y-3">
                  {mockOrder.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-stone-100 last:border-0">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-lg bg-stone-100 flex items-center justify-center">
                          <span className="text-2xl">🏠</span>
                        </div>
                        <div>
                          <p className="font-medium text-stone-950">{item.name}</p>
                          <p className="text-xs text-stone-500">Qty: {item.qty} × QAR {item.price.toLocaleString()}</p>
                        </div>
                      </div>
                      <span className="font-semibold text-stone-950">QAR {(item.price * item.qty).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Address */}
              <div className="border-t border-stone-100 px-6 py-6 md:px-8 md:py-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-stone-950 mb-2">Shipping Address</h4>
                    <p className="text-stone-600">{mockOrder.shippingAddress}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="px-4 py-2 rounded-lg bg-stone-100 text-sm text-stone-600">
                      <Mail className="h-4 w-4 inline mr-1" /> Updates via Email
                    </div>
                    <div className="px-4 py-2 rounded-lg bg-stone-100 text-sm text-stone-600">
                      <Phone className="h-4 w-4 inline mr-1" /> SMS Notifications
                    </div>
                  </div>
                </div>
              </div>

              {/* Carrier Tracking */}
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 md:p-8 mx-6 md:mx-8 mb-6 md:mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <Truck className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-950 mb-2">Track with {mockOrder.carrier}</h4>
                    <p className="text-stone-600 mb-4">Your order is being shipped via {mockOrder.carrier}. Use the tracking number below to get real-time updates.</p>
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="flex-1 min-w-[200px]">
                        <span className="text-xs text-stone-500 block mb-1">Tracking Number</span>
                        <code className="font-mono text-base text-stone-900 bg-stone-100 px-3 py-2 rounded-lg inline-block">{mockOrder.trackingNumber}</code>
                      </div>
                      <Button
                        variant="primary"
                        className="whitespace-nowrap"
                        title="Track on DHL"
                        secondIcon={<ArrowRight className="h-4 w-4" />}
                        onClick={() => window.open(`https://www.dhl.com/en/express/tracking.html?AWB=${mockOrder.trackingNumber}`, "_blank")}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Need Help */}
              <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 md:p-8 mx-6 md:mx-8 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-stone-100 flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-950 mb-2">Need Help with Your Order?</h4>
                    <p className="text-stone-600 mb-4">Our support team is here to help. Contact us for any questions about your order, tracking, or returns.</p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href="mailto:support@sanaayadawiya.com"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-600 text-white font-semibold text-sm hover:bg-amber-700 transition-colors"
                      >
                        <Mail className="h-4 w-4" />
                        Email Support
                      </a>
                      <a
                        href="tel:+97444445555"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-stone-200 hover:border-amber-300 hover:bg-amber-50 text-stone-700 font-semibold text-sm transition-colors"
                      >
                        <Phone className="h-4 w-4" />
                        Call +974 4444 5555
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Not found message */}
        {searched && !found && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-md mx-auto text-center"
          >
            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8 md:p-12">
              <AlertCircle className="h-16 w-16 text-amber-400 mx-auto mb-4" />
              <h3 className="font-serif text-2xl font-medium text-stone-950 mb-2">Order Not Found</h3>
              <p className="text-stone-600 mb-6">We couldn't find an order matching that order number and email. Please double-check your information and try again.</p>
              <Button
                variant="default"
                title="Search Again"
                firstIcon={<Search className="h-4 w-4" />}
                onClick={() => setSearched(false)}
              />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default TrackOrderPage;