import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, TrendingUp, Trophy, ArrowRight } from "lucide-react";

export default function LessonsSection() {
  const lessons = [
    {
      icon: Sparkles,
      title: "Beginner Lessons",
      level: "First Time",
      description: "Perfect for those taking their first steps on snow. Learn the basics with patient, experienced instructors.",
      highlights: [
        "Equipment familiarization",
        "Basic turning techniques",
        "Safety fundamentals",
        "Confidence building"
      ],
      image: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=800&q=80",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: TrendingUp,
      title: "Intermediate Coaching",
      level: "Advancing Skills",
      description: "Take your skiing to the next level with advanced techniques and mountain navigation.",
      highlights: [
        "Parallel turns mastery",
        "Varied terrain practice",
        "Speed control techniques",
        "Mountain awareness"
      ],
      image: "https://images.unsplash.com/photo-1551524164-687a55dd1126?w=800&q=80",
      color: "from-blue-500 to-cyan-600"
    },
    {
      icon: Trophy,
      title: "Advanced Mogul Training",
      level: "Expert Level",
      description: "Master the art of mogul skiing with specialized coaching from competition-level instructors.",
      highlights: [
        "Mogul line selection",
        "Absorption techniques",
        "Competition preparation",
        "Advanced form refinement"
      ],
      image: "https://images.unsplash.com/photo-1609588559756-a1c35ea8fc2f?w=800&q=80",
      color: "from-purple-500 to-pink-600"
    }
  ];

  return (
    <section id="lessons" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 px-4 py-2 bg-blue-100 text-blue-700 text-sm font-semibold">
            WINTER 2026 PROGRAMS
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Expert Lessons for Every Level
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you're stepping on skis for the first time or perfecting your mogul technique, 
            our professional instructors will guide your journey.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {lessons.map((lesson, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="group"
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${lesson.color} opacity-40 z-10`} />
                  <img
                    src={lesson.image}
                    alt={lesson.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 z-20">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-3">
                      <lesson.icon className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <Badge className={`mb-3 bg-gradient-to-r ${lesson.color} text-white border-none`}>
                    {lesson.level}
                  </Badge>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {lesson.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {lesson.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-6">
                    {lesson.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <Button className={`w-full bg-gradient-to-r ${lesson.color} hover:opacity-90 text-white group/btn`}>
                    Book This Lesson
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}