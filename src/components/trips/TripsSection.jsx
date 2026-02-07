import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Users, ArrowRight } from "lucide-react";

export default function TripsSection() {
  const trips = [
    {
      title: "Mont-Tremblant",
      location: "Quebec, Canada",
      duration: "Weekend Getaway",
      groupSize: "15-25 people",
      image: "https://images.unsplash.com/photo-1583920238706-20bc83f0eda7?w=800&q=80",
      description: "Experience Quebec's premier ski resort with charming village atmosphere and world-class slopes.",
      badge: "Popular",
      badgeColor: "bg-amber-500"
    },
    {
      title: "The Alps",
      location: "Dolomitis, Italy",
      duration: "7-10 Days",
      groupSize: "10-15 people",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68ebc5396b113f3747f28bca/a00429a20_CortinadAmpezzoskiresortItalyCREDITbandionit.jpg",
      description: "Ultimate European ski adventure in legendary Alpine resorts.",
      badge: "Exclusive",
      badgeColor: "bg-purple-500"
    },
    {
      title: "Canadian Rockies Ski Paradise",
      location: "Alberta and British Columbia, Canada",
      duration: "5-7 Days",
      groupSize: "10-15 people",
      image: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=800&q=80",
      description: "North America's largest ski resort offers endless terrain and breathtaking mountain views.",
      badge: "Best Value",
      badgeColor: "bg-green-500"
    }
  ];

  return (
    <section id="trips" className="py-24 bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 px-4 py-2 bg-cyan-100 text-cyan-700 text-sm font-semibold">
            WINTER 2026 DESTINATIONS
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Unforgettable Ski Adventures
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join us for incredible group trips to Canada's finest resorts and Europe's legendary Alps. 
            Make memories that last a lifetime.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {trips.map((trip, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="group"
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge className={`${trip.badgeColor} text-white border-none px-3 py-1 text-xs font-semibold`}>
                      {trip.badge}
                    </Badge>
                  </div>

                  {/* Title Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-3xl font-bold text-white mb-1">
                      {trip.title}
                    </h3>
                    <div className="flex items-center gap-2 text-white/90 text-sm">
                      <MapPin className="w-4 h-4" />
                      {trip.location}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex-1 flex flex-col">
                  <p className="text-gray-600 mb-6 leading-relaxed flex-1">
                    {trip.description}
                  </p>

                  {/* Trip Details */}
                  <div className="space-y-3 mb-6 pb-6 border-b border-gray-100">
                    <div className="flex items-center gap-3 text-gray-600">
                      <Calendar className="w-5 h-5 text-blue-500" />
                      <span className="text-sm font-medium">{trip.duration}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600">
                      <Users className="w-5 h-5 text-blue-500" />
                      <span className="text-sm font-medium">{trip.groupSize}</span>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white group/btn">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 text-blue-600 font-medium">
            <span>Custom group trips available</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}