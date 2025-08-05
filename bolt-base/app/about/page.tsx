'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Heart, Users, Target, Award } from 'lucide-react'
import SocialMediaStats from '@/components/SocialMediaStats'

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description: "We approach every family with empathy and understanding, recognizing their sacrifices."
  },
  {
    icon: Users,
    title: "Community",
    description: "Building a strong network of students and supporters to create lasting impact."
  },
  {
    icon: Target,
    title: "Purpose",
    description: "Focused on meaningful action that directly benefits martyr families."
  },
  {
    icon: Award,
    title: "Honor",
    description: "Honoring the memory of our heroes through dedicated service to their families."
  }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-saffron to-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl font-bold mb-6">About Samarpana</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              We are a passionate group of students united by a common purpose: 
              to support and honor the families of our brave martyrs who sacrificed everything for our nation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-black mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Samarpana was born from the belief that we, as students and future leaders, 
                have a responsibility to give back to those who have given everything for our freedom and security.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We work tirelessly to raise funds, create awareness, and provide direct support to martyr families 
                through various initiatives including educational scholarships, healthcare support, and emotional assistance.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Every event we organize, every rupee we raise, and every moment we dedicate to this cause 
                is our humble tribute to the heroes who made the ultimate sacrifice.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center shadow-xl">
                <div className="text-center text-gray-500">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gray-300 rounded-full flex items-center justify-center">
                    <Heart className="w-12 h-12" />
                  </div>
                  <p className="text-lg font-medium">Mission Image</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-black mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core values guide everything we do and shape our approach to supporting martyr families
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full text-center hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="w-16 h-16 mx-auto mb-4 bg-saffron/10 rounded-full flex items-center justify-center">
                        <IconComponent className="w-8 h-8 text-saffron" />
                      </div>
                      <h3 className="text-xl font-bold text-black mb-3">{value.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Social Media Stats */}
      <SocialMediaStats />

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-black mb-8">Our Story</h2>
            <div className="prose prose-lg mx-auto text-gray-600">
              <p className="text-lg leading-relaxed mb-6">
                Samarpana began in 2023 when a group of university students realized that while we celebrate 
                our martyrs on national holidays, the daily struggles of their families often go unnoticed.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                What started as a small fundraiser in our college canteen has grown into a movement spanning 
                multiple universities, with hundreds of volunteers working together to make a real difference.
              </p>
              <p className="text-lg leading-relaxed">
                Today, we're proud to have supported over 150 families across the country, providing everything 
                from educational scholarships for children to healthcare assistance for elderly parents. 
                But our work is far from over – every day, we strive to honor our heroes by caring for those they left behind.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}