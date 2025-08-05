'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CalendarDays, ExternalLink } from 'lucide-react'

const newsItems = [
  {
    title: "Fundraising Event Raises ₹2.5 Lakhs for Martyr Families",
    summary: "Our recent charity concert successfully raised funds to support five martyr families in the Delhi region.",
    date: "2024-01-15",
    category: "Fundraising"
  },
  {
    title: "Partnership with Local NGOs Strengthens Our Reach",
    summary: "Samarpana has partnered with three established NGOs to better serve martyr families across North India.",
    date: "2024-01-10",
    category: "Partnership"
  },
  {
    title: "Student Volunteers Reach 500+ Mark",
    summary: "Our growing community of dedicated student volunteers continues to expand across multiple universities.",
    date: "2024-01-05",
    category: "Community"
  }
]

export default function NewsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-black mb-4">Latest News & Updates</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with our latest initiatives and impact in supporting martyr families
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 group cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-saffron bg-orange-100 px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-saffron transition-colors duration-200" />
                  </div>
                  <CardTitle className="text-lg font-bold text-black group-hover:text-saffron transition-colors duration-200">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {item.summary}
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <CalendarDays className="w-4 h-4 mr-2" />
                    {new Date(item.date).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}