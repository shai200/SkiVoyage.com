import React from "react";
import { motion } from "framer-motion";
import { Globe, Heart, TrendingUp } from "lucide-react";

export default function AboutSection() {
  const features = [
    {
      icon: Globe,
      title: "Multicultural Community",
      description: "Connect with English, Hebrew, and Russian-speaking ski enthusiasts from diverse backgrounds"
    },
    {
      icon: Heart,
      title: "All Skill Levels Welcome",
      description: "From first-time skiers to advanced mogul masters, everyone finds their place"
    },
    {
      icon: TrendingUp,
      title: "Continuous Growth",
      description: "Professional coaching and supportive community to help you reach new heights"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-blue-600">Ski Voyage</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            More than just a ski club—we're a vibrant, multicultural family that shares 
            the passion for winter sports and the joy of mountain adventures.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}