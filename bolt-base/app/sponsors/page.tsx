'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ExternalLink, Heart, Users, Zap } from 'lucide-react'

const sponsorTiers = [
  {
    tier: "Platinum Partners",
    description: "Our major supporters who enable large-scale impact",
    sponsors: [
      {
        name: "TechCorp Industries",
        logo: "TC",
        contribution: "₹5,00,000+",
        description: "Technology solutions provider supporting our digital infrastructure and event management systems.",
        category: "Technology",
        website: "#"
      },
      {
        name: "Education Foundation",
        logo: "EF", 
        contribution: "₹3,50,000+",
        description: "Educational support organization providing scholarships for martyr children.",
        category: "Education",
        website: "#"
      }
    ]
  },
  {
    tier: "Gold Supporters",
    description: "Significant contributors to our cause",
    sponsors: [
      {
        name: "Local Business Alliance",
        logo: "LBA",
        contribution: "₹2,00,000+",
        description: "Coalition of local businesses supporting community welfare initiatives.",
        category: "Business",
        website: "#"
      },
      {
        name: "Student Union Council", 
        logo: "SUC",
        contribution: "₹1,50,000+",
        description: "Student governance body providing organizational and financial support.",
        category: "Education",
        website: "#"
      },
      {
        name: "Healthcare Plus",
        logo: "HP",
        contribution: "₹1,75,000+",
        description: "Medical services provider offering healthcare support to beneficiary families.",
        category: "Healthcare",
        website: "#"
      }
    ]
  },
  {
    tier: "Community Partners",
    description: "Local organizations and individual supporters",
    sponsors: [
      {
        name: "City Bank",
        logo: "CB",
        contribution: "₹75,000+",
        description: "Financial institution supporting our fund management and transfers.",
        category: "Finance",
        website: "#"
      },
      {
        name: "Media House",
        logo: "MH",
        contribution: "In-kind",
        description: "Media coverage and publicity support for our events and campaigns.",
        category: "Media",
        website: "#"
      },
      {
        name: "Transport Services",
        logo: "TS",
        contribution: "In-kind",
        description: "Transportation support for events and family assistance programs.",
        category: "Logistics",
        website: "#"
      }
    ]
  }
]

const categoryIcons = {
  Technology: Zap,
  Education: Users,
  Business: Heart,
  Healthcare: Heart,
  Finance: Zap,
  Media: Users,
  Logistics: Zap
}

export default function SponsorsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-black mb-4">Our Sponsors & Partners</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're grateful to our amazing sponsors and partners who share our vision and help us create meaningful impact for martyr families
          </p>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-r from-saffron to-green rounded-2xl p-8 mb-16 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Become a sponsor and help us expand our reach to support more martyr families across the nation
          </p>
          <Button 
            className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
          >
            Become a Sponsor
          </Button>
        </motion.div>

        {/* Sponsor Tiers */}
        <div className="space-y-16">
          {sponsorTiers.map((tier, tierIndex) => (
            <motion.div
              key={tierIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: tierIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-black mb-2">{tier.tier}</h2>
                <p className="text-lg text-gray-600">{tier.description}</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tier.sponsors.map((sponsor, index) => {
                  const IconComponent = categoryIcons[sponsor.category as keyof typeof categoryIcons] || Heart
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Card className="h-full hover:shadow-lg transition-shadow duration-300 group">
                        <CardHeader className="text-center">
                          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-saffron to-green rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                            {sponsor.logo}
                          </div>
                          <CardTitle className="text-xl text-black group-hover:text-saffron transition-colors duration-300">
                            {sponsor.name}
                          </CardTitle>
                          <div className="flex items-center justify-center space-x-2 text-sm">
                            <IconComponent className="w-4 h-4 text-saffron" />
                            <span className="text-gray-600">{sponsor.category}</span>
                          </div>
                        </CardHeader>
                        <CardContent className="text-center">
                          <div className="mb-4">
                            <span className="text-2xl font-bold text-green">{sponsor.contribution}</span>
                            <p className="text-sm text-gray-500">Total Contribution</p>
                          </div>
                          <p className="text-gray-600 mb-4 leading-relaxed">
                            {sponsor.description}
                          </p>
                          <Button 
                            variant="outline" 
                            className="w-full group-hover:bg-saffron group-hover:text-white group-hover:border-saffron transition-all duration-300"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Learn More
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 bg-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-black text-center mb-8">Impact Through Partnership</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-saffron mb-2">₹25L+</div>
              <p className="text-gray-600">Total Funds Raised</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green mb-2">15+</div>
              <p className="text-gray-600">Active Sponsors</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-saffron mb-2">150+</div>
              <p className="text-gray-600">Families Supported</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green mb-2">3</div>
              <p className="text-gray-600">Years of Impact</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}