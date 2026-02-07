import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Clock, Users, Star } from "lucide-react";

export default function PricingSection() {
  const [currency, setCurrency] = useState("CAD");

  const packages = [
    {
      name: "Individual Session",
      icon: Clock,
      description: "One-on-one or semi-private lesson",
      pricing: { CAD: 140, USD: 100 },
      duration: "1 Hour",
      popular: false,
      features: [
        "Personalized instruction",
        "Flexible scheduling",
        "All skill levels",
        "Equipment recommendations",
        "Video analysis available"
      ]
    },
    {
      name: "Group Lesson",
      icon: Users,
      description: "Small group of 3-5 enthusiasts",
      pricing: { CAD: 170, USD: 120 },
      duration: "1 Hour",
      popular: true,
      features: [
        "Learn with friends",
        "Social atmosphere",
        "Shared motivation",
        "All skill levels",
        "Group dynamics practice"
      ]
    },
    {
      name: "Half-Day Program",
      icon: Star,
      description: "Immersive morning or afternoon",
      pricing: { CAD: 500, USD: 350 },
      duration: "4 Hours",
      popular: false,
      features: [
        "Extended practice time",
        "Multiple skill focus",
        "Lunch/snack break",
        "Terrain exploration",
        "Technique refinement"
      ]
    },
    {
      name: "Full-Day Experience",
      icon: Star,
      description: "Complete day of coaching",
      pricing: { CAD: 700, USD: 500 },
      duration: "8 Hours",
      popular: false,
      features: [
        "All-day instruction",
        "Lunch included",
        "Multiple terrains",
        "Video analysis",
        "Maximum progression"
      ]
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 px-4 py-2 bg-amber-100 text-amber-700 text-sm font-semibold">
            WINTER 2025-2026 PRICING
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Investment in Your Skills
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choose the package that fits your goals and schedule. All lessons include expert instruction 
            and a supportive learning environment.
          </p>

          {/* Currency Switcher */}
          <div className="inline-flex bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setCurrency("CAD")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                currency === "CAD"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              CAD
            </button>
            <button
              onClick={() => setCurrency("USD")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                currency === "USD"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              USD
            </button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="relative"
            >
              <div
                className={`bg-white rounded-3xl p-8 h-full flex flex-col transition-all duration-300 ${
                  pkg.popular
                    ? "ring-2 ring-blue-500 shadow-2xl shadow-blue-500/20 -translate-y-2"
                    : "shadow-lg hover:shadow-xl hover:-translate-y-1"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-none px-4 py-1.5 text-xs font-semibold shadow-lg">
                      MOST POPULAR
                    </Badge>
                  </div>
                )}

                <div className="mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-4">
                    <pkg.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {pkg.description}
                  </p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-gray-900">
                      {pkg.pricing[currency]}
                    </span>
                    <span className="text-gray-500 text-lg">
                      {currency}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm mt-2">
                    {pkg.duration} • All levels
                  </p>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full ${
                    pkg.popular
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
                      : "bg-gray-900 hover:bg-gray-800 text-white"
                  }`}
                >
                  Book Now
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Need a Custom Package?
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                We offer flexible scheduling, multi-lesson discounts, and custom programs 
                for families and groups. Contact us to create your perfect ski experience.
              </p>
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                Contact Us
              </Button>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h4 className="font-semibold text-gray-900 mb-4">What's Included:</h4>
              <ul className="space-y-2">
                {[
                  "Professional certified instruction",
                  "Safety equipment guidance",
                  "Technique video analysis",
                  "Progress tracking",
                  "Access to club community"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}