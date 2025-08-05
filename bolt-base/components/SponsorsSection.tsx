'use client'

import { motion } from 'framer-motion'

const sponsors = [
  { name: "Tech Corp", logo: "TC", description: "Technology Partner" },
  { name: "Education Plus", logo: "E+", description: "Educational Support" },
  { name: "Local Business", logo: "LB", description: "Community Partner" },
  { name: "Student Union", logo: "SU", description: "Organizing Partner" },
]

export default function SponsorsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-black mb-4">Our Supporters</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Thanks to our amazing partners and sponsors who help us make a difference
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {sponsors.map((sponsor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-24 h-24 mx-auto mb-4 bg-white rounded-full shadow-lg flex items-center justify-center text-2xl font-bold text-saffron group-hover:shadow-xl transition-shadow duration-300">
                {sponsor.logo}
              </div>
              <h3 className="font-semibold text-black mb-1">{sponsor.name}</h3>
              <p className="text-sm text-gray-600">{sponsor.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}