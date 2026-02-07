import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { base44 } from "@/api/base44Client";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Send, Sparkles } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function WaitlistSection() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    skill_level: "",
    interests: [],
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = useMutation({
    mutationFn: async (data) => {
      // Here you would integrate with your email service or database
      // For now, we'll just simulate success
      await new Promise(resolve => setTimeout(resolve, 1000));
      return data;
    },
    onSuccess: () => {
      setSubmitted(true);
      setFormData({
        full_name: "",
        email: "",
        phone: "",
        skill_level: "",
        interests: [],
        message: ""
      });
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    submitMutation.mutate(formData);
  };

  const interests = [
    "Beginner Lessons",
    "Intermediate Coaching",
    "Advanced Moguls",
    "Family Programs",
    "Canada Trips",
    "European Alps Trips"
  ];

  const toggleInterest = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  if (submitted) {
    return (
      <section className="py-24 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-700">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-12 shadow-2xl"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              You're on the List! 🎉
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Welcome to the Ski Voyage family! We'll be in touch soon with exclusive 
              Winter 2026-2027 offers and early bird pricing.
            </p>
            <Button
              onClick={() => setSubmitted(false)}
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              Submit Another Response
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-700 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            EXCLUSIVE EARLY ACCESS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Join the Winter 2026-2027 Waitlist
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Be the first to know about new programs, exclusive discounts, and secure your 
            spot for next season. Limited spaces available!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <Label htmlFor="full_name" className="text-gray-900 mb-2 block font-medium">
                  Full Name *
                </Label>
                <Input
                  id="full_name"
                  required
                  value={formData.full_name}
                  onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                  placeholder="Your name"
                  className="h-12"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-gray-900 mb-2 block font-medium">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="your@email.com"
                  className="h-12"
                />
              </div>
            </div>

            <div className="mb-6">
              <Label htmlFor="phone" className="text-gray-900 mb-2 block font-medium">
                Phone Number
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="+1 (514) 555-0123"
                className="h-12"
              />
            </div>

            <div className="mb-6">
              <Label htmlFor="skill_level" className="text-gray-900 mb-2 block font-medium">
                Current Skill Level
              </Label>
              <select
                id="skill_level"
                value={formData.skill_level}
                onChange={(e) => setFormData({...formData, skill_level: e.target.value})}
                className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select your level</option>
                <option value="never_skied">Never Skied Before</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="expert">Expert</option>
              </select>
            </div>

            <div className="mb-6">
              <Label className="text-gray-900 mb-3 block font-medium">
                I'm Interested In: (Select all that apply)
              </Label>
              <div className="grid md:grid-cols-2 gap-3">
                {interests.map((interest) => (
                  <div key={interest} className="flex items-center gap-3">
                    <Checkbox
                      id={interest}
                      checked={formData.interests.includes(interest)}
                      onCheckedChange={() => toggleInterest(interest)}
                    />
                    <Label
                      htmlFor={interest}
                      className="text-gray-700 cursor-pointer font-normal"
                    >
                      {interest}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <Label htmlFor="message" className="text-gray-900 mb-2 block font-medium">
                Additional Comments or Questions
              </Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="Tell us about your goals, questions, or special requirements..."
                className="h-32 resize-none"
              />
            </div>

            <Button
              type="submit"
              disabled={submitMutation.isPending}
              className="w-full h-14 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white text-lg font-semibold shadow-lg shadow-blue-500/30 group"
            >
              {submitMutation.isPending ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3" />
                  Submitting...
                </>
              ) : (
                <>
                  Join Waitlist
                  <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>

            {submitMutation.isError && (
              <Alert variant="destructive" className="mt-4">
                <AlertDescription>
                  Something went wrong. Please try again or contact us directly.
                </AlertDescription>
              </Alert>
            )}

            <p className="text-center text-sm text-gray-500 mt-6">
              By joining, you agree to receive occasional updates about Ski Voyage programs. 
              You can unsubscribe anytime.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}