"use client";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { motion } from "framer-motion";
import AnimateParagraph from "@/app/(public)/ui/AnimateParagraph/AnimateParagraph";
import AppText from "@/app/(public)/ui/AppText/AppText";
import AppTextArea from "@/app/(public)/ui/AppTextarea/AppTextarea";
import Button from "@/app/(public)/ui/Button/Button";

import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { contactDefaultValues } from "@/app/defaultValues";
import { toast } from "sonner";

interface ContactInfo {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  subtext?: string;
}

const ContactCard = ({ info, delay = 0 }: { info: ContactInfo; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay: 0.2 + delay, ease: "easeOut" }}
    className="group relative p-6 rounded-2xl bg-white border border-stone-100 hover:border-amber-200 hover:shadow-xl hover:shadow-amber-100 transition-all duration-500"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
    <div className="relative z-10 flex items-start gap-4">
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        <info.icon className="h-6 w-6 text-amber-600" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground">{info.label}</p>
        <p className="font-semibold text-stone-900 text-base mt-0.5">{info.value}</p>
        {info.subtext && <p className="text-xs text-stone-400 mt-0.5">{info.subtext}</p>}
      </div>
    </div>
  </motion.div>
);

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: contactDefaultValues,
  });

  const onSubmit = async (data: Record<string, unknown>) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // In a real app, you would send the data to your API here
      console.log("Form submitted:", data);
      
      setSubmitStatus("success");
      toast.success("Message sent successfully! We&apos;ll get back to you soon.");
      reset();
    } catch {
      setSubmitStatus("error");
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <AppText
              label="Name"
              className="flex flex-col gap-2"
              error={errors.name?.message}
              {...field}
            />
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <AppText
              label="Email"
              className="flex flex-col gap-2"
              error={errors.email?.message}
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
            label="Phone (Optional)"
            className="flex flex-col gap-2"
            error={errors.phone?.message}
            {...field}
          />
        )}
      />

      <Controller
        control={control}
        name="message"
        render={({ field }) => (
          <AppTextArea
            label="Message"
            rows={5}
            cols={4}
            className="flex flex-col gap-2"
            error={errors.message?.message}
            {...field}
          />
        )}
      />

      {/* Status Messages */}
      {submitStatus === "success" && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-100 rounded-xl"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
            <CheckCircle className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <p className="font-semibold text-emerald-800">Message Sent!</p>
            <p className="text-sm text-emerald-700">Thank you for reaching out. We&apos;ll respond within 24 hours.</p>
          </div>
        </motion.div>
      )}

      {submitStatus === "error" && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-xl"
        >
          <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
            <span className="text-red-600 font-bold">!</span>
          </div>
          <div>
            <p className="font-semibold text-red-800">Failed to Send</p>
            <p className="text-sm text-red-700">Please check your connection and try again.</p>
          </div>
        </motion.div>
      )}

      <Button
        title={isSubmitting ? "Sending..." : "Send Message"}
        variant="primary"
        type="submit"
        isLoading={isSubmitting}
        firstIcon={<Send className="h-5 w-5" />}
        className="w-full md:w-auto justify-center"
        disabled={isSubmitting}
      />
    </motion.form>
  );
};

const Contact = () => {
  const contactInfo: ContactInfo[] = [
    {
      icon: Phone,
      label: "Call Us",
      value: "+1 (555) 123-4567",
      subtext: "Mon–Sat 10am–6pm EST",
    },
    {
      icon: Mail,
      label: "Email Us",
      value: "hello@carpetgallery.com",
      subtext: "We reply within 24 hours",
    },
    {
      icon: MapPin,
      label: "Visit Us",
      value: "123 Heritage Lane",
      subtext: "New York, NY 10001",
    },
  ];

  return (
    <section className="py-20 md:py-20 bg-stone-50/30" aria-labelledby="contact-heading">
      <div className="md:px-10 px-6">
        {/* Header */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-center capitalize text-stone-950"
          >
            Get in Touch
          </motion.h1>
          <AnimateParagraph
            paragraph="Email us or reach out to our team for personalized assistance"
          />
        </motion.article>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1.2fr] gap-x-12 gap-y-16 items-start"
        >
          {/* Contact Info Cards */}
          <div className="space-y-4">
            {contactInfo.map((info, index) => (
              <ContactCard key={info.label} info={info} delay={index * 0.1} />
            ))}

            {/* Social/Trust */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="pt-8 border-t border-stone-100"
            >
              <h3 className="font-semibold text-stone-900 mb-4">Follow Our Journey</h3>
              <div className="flex gap-3">
                {["Instagram", "Pinterest", "Houzz", "Facebook"].map((platform) => (
                  <a
                    key={platform}
                    href="#"
                    className="w-11 h-11 rounded-xl bg-stone-100 hover:bg-amber-100 hover:border-amber-200 flex items-center justify-center text-stone-500 hover:text-amber-600 border border-stone-200 transition-all duration-300"
                    aria-label={`Follow us on ${platform}`}
                  >
                    <span className="text-sm font-semibold">{platform[0]}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 md:p-8">
              <div className="mb-6">
                <h2 className="font-serif text-2xl md:text-3xl font-medium text-stone-900 mb-2">
                  Send a Message
                </h2>
                <p className="text-muted-foreground">
                  Have questions about a piece? Need help with a custom order? We&apos;d love to hear from you.
                </p>
              </div>
              <ContactForm />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;