"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, CheckCircle, Sparkles } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { toast } from "sonner";
import Button from "@/app/(public)/ui/Button/Button";

const Newsletter = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "" },
    mode: "onBlur",
  });

  const onSubmit = async (data: { email: string }) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1200));
      
      // In a real app: await api.newsletter.subscribe(data.email)
      console.log("Newsletter signup:", data.email);
      
      setSubmitStatus("success");
      toast.success("Welcome! You'll receive our next edition.");
      reset();
    } catch {
      setSubmitStatus("error");
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      className="py-20 md:py-32 relative overflow-hidden"
      aria-labelledby="newsletter-heading"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-amber-50/50 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23f59e0b\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-100" aria-hidden="true" />

      <div className="relative md:px-10 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Header */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6">
            <Sparkles className="h-4 w-4 text-amber-600" />
            <span className="text-sm font-semibold text-amber-700">Join Our Inner Circle</span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-stone-950 mb-6"
          >
            Design Inspiration, Delivered
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground font-light leading-relaxed max-w-xl mx-auto mb-10"
          >
            Exclusive access to new collections, design guides, artisan stories, and private sales. No spam—just inspiration.
          </motion.p>

          {/* Benefits */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <span>First access to limited editions</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <span>Design guides from experts</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <span>Private sale invitations</span>
            </div>
          </div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            className="max-w-md mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Controller
              control={control}
              name="email"
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Please enter a valid email",
                },
              }}
              render={({ field }) => (
                <div className="relative">
                  <label htmlFor="email" className="sr-only">Email address</label>
                  <input
                    {...field}
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    className={`w-full px-6 py-4 pl-14 rounded-xl bg-white/80 backdrop-blur-sm border ${
                      errors.email
                        ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                        : "border-stone-200 focus:border-amber-500 focus:ring-amber-200"
                    } rounded-xl transition-all duration-300 placeholder:text-stone-400 text-stone-900 focus:ring-2 focus:ring-offset-0 focus:outline-none`}
                    disabled={isSubmitting}
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500">
                    <Mail className="h-5 w-5" />
                  </div>
                  {errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute bottom-[-24px] left-4 text-sm text-red-500 font-medium"
                    >
                      {errors.email.message}
                    </motion.p>
                  )}
                </div>
              )}
            />
            <Button
              type="submit"
              title={isSubmitting ? "Subscribing..." : "Subscribe"}
              variant="primary"
              isLoading={isSubmitting}
              firstIcon={<ArrowRight className="h-5 w-5" />}
              className="w-full md:w-auto mt-4 justify-center group"
              disabled={isSubmitting}
            />
          </motion.form>

          {/* Status Messages */}
          {submitStatus === "success" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="mt-8 flex items-center gap-4 p-6 bg-emerald-50 border border-emerald-100 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <p className="font-semibold text-emerald-800">You&apos;re In!</p>
                <p className="text-sm text-emerald-700 mt-1">Check your inbox for a welcome gift &mdash; 10% off your first order.</p>
              </div>
            </motion.div>
          )}

          {submitStatus === "error" && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-center text-red-500 font-medium"
            >
              Something went wrong. Please try again.
            </motion.p>
          )}

          {/* Privacy note */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-8 text-center text-xs text-stone-400"
          >
            By subscribing, you agree to our <a href="/privacy" className="underline hover:text-amber-600">Privacy Policy</a>. Unsubscribe anytime.
          </motion.p>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-16 flex flex-wrap justify-center gap-6 md:gap-10 text-sm text-stone-400"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <span>50,000+ Subscribers</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <span>Weekly Editions</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <span>Zero Spam</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;