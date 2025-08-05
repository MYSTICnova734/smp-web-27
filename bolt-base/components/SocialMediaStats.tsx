'use client'

import { motion } from 'framer-motion'
import { Instagram, Users, Heart, Share2 } from 'lucide-react'

const stats = [
  { icon: Users, label: "Followers", value: "25K+", color: "text-saffron" },
  { icon: Heart, label: "Lives Impacted", value: "150+", color: "text-green" },
  { icon: Share2, label: "Volunteers", value: "500+", color: "text-black" },
  { icon: Instagram, label: "Posts", value: "1.2K", color: "text-saffron" },
]

export default function SocialMediaStats() {
  return (
    <section className="py-20 bg-gradient-to-r from-saffron to-green">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Our Impact in Numbers</h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Building a strong community to support our heroes' families
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300"
              >
                <IconComponent className="w-12 h-12 mx-auto mb-4 text-white" />
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                  className="text-3xl font-bold text-white mb-2"
                >
                  {stat.value}
                </motion.div>
                <p className="text-white/90 font-medium">{stat.label}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}