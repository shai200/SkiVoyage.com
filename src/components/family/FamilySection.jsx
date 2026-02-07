import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, Users, Trophy, Smile, Camera, ArrowRight } from "lucide-react";

export default function FamilySection() {
  const features = [
    {
      icon: Users,
      title: "Family Packages",
      description: "Special pricing for families skiing together. Create memories while everyone improves their skills."
    },
    {
      icon: Smile,
      title: "Kids' Programs",
      description: "Age-appropriate lessons, games, and activities that make learning fun for children of all ages."
    },
    {
      icon: Trophy,
      title: "Ski Races & Games",
      description: "Friendly competitions and engaging games that build confidence and make skiing exciting."
    },
    {
      icon: Camera,
      title: "Memory Making",
      description: "Professional photos, group activities, and unforgettable moments your family will treasure."
    }
  ];

  return (
    <section id="family" className="py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Heart className="w-4 h-4" />
              FAMILY-FRIENDLY
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Bring the Whole Family
            </h2>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Ski Voyage isn't just about skiing—it's about creating magical winter memories with 
              the people you love. Our family programs are designed to ensure everyone has an 
              amazing time, from toddlers to grandparents.
            </p>

            <div className="space-y-6 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 group">
                View Family Packages
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
                Contact for Custom Plans
              </Button>
            </div>
          </motion.div>

          {/* Images Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="rounded-3xl overflow-hidden shadow-xl h-64">
                <img
                  src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&q=80"
                  alt="Family skiing together"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-3xl overflow-hidden shadow-xl h-48">
                <img
                  src="https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=600&q=80"
                  alt="Kids learning to ski"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="rounded-3xl overflow-hidden shadow-xl h-48">
                <img
                  src="https://images.unsplash.com/photo-1609588559756-a1c35ea8fc2f?w=600&q=80"
                  alt="Happy family on mountain"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-3xl overflow-hidden shadow-xl h-64">
                <img
                  src="https://images.unsplash.com/photo-1551524164-687a55dd1126?w=600&q=80"
                  alt="Group photo on slopes"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Additional Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid md:grid-cols-3 gap-6 mt-16"
        >
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="text-4xl mb-4">👨‍👩‍👧‍👦</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">All Ages Welcome</h3>
            <p className="text-gray-600">Programs designed for everyone from age 3 to 99. No one gets left behind!</p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="text-4xl mb-4">🎿</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Light Supervision</h3>
            <p className="text-gray-600">Need a break? We offer supervised activities so parents can enjoy some runs too.</p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="text-4xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Special Events</h3>
            <p className="text-gray-600">Family ski days, holiday celebrations, and end-of-season parties everyone loves.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}