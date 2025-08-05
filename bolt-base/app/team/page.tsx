'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Mail, Phone, Linkedin } from 'lucide-react'

const currentTeam = [
  {
    name: "Arjun Sharma",
    designation: "Founder & President",
    department: "Computer Science",
    year: "Final Year",
    bio: "Passionate about social causes and technology. Started Samarpana to bridge the gap between awareness and action.",
    image: "AS",
    contact: { email: "arjun@samarpana.org", phone: "+91 98765 43210" }
  },
  {
    name: "Priya Patel",
    designation: "Vice President",
    department: "Social Work",
    year: "Third Year", 
    bio: "Dedicated to community service with experience in NGO management and volunteer coordination.",
    image: "PP",
    contact: { email: "priya@samarpana.org", phone: "+91 98765 43211" }
  },
  {
    name: "Rahul Singh",
    designation: "Event Coordinator",
    department: "Management",
    year: "Second Year",
    bio: "Specializes in organizing large-scale events and managing logistics for fundraising activities.",
    image: "RS",
    contact: { email: "rahul@samarpana.org", phone: "+91 98765 43212" }
  },
  {
    name: "Anita Kumar",
    designation: "Finance Head",
    department: "Commerce",
    year: "Third Year",
    bio: "Ensures transparent financial management and proper allocation of funds to beneficiary families.",
    image: "AK",
    contact: { email: "anita@samarpana.org", phone: "+91 98765 43213" }
  },
  {
    name: "Vikram Gupta",
    designation: "Media & Outreach",
    department: "Mass Communication",
    year: "Final Year",
    bio: "Handles social media campaigns and public relations to amplify our message and reach.",
    image: "VG",
    contact: { email: "vikram@samarpana.org", phone: "+91 98765 43214" }
  },
  {
    name: "Kavya Reddy",
    designation: "Volunteer Coordinator",
    department: "Psychology",
    year: "Second Year",
    bio: "Manages volunteer recruitment, training, and ensures smooth coordination across all activities.",
    image: "KR",
    contact: { email: "kavya@samarpana.org", phone: "+91 98765 43215" }
  }
]

const previousTeam = [
  {
    name: "Dr. Meera Joshi",
    designation: "Faculty Advisor (2023)",
    department: "Social Sciences",
    bio: "Provided guidance during the initial formation of Samarpana.",
    image: "MJ"
  },
  {
    name: "Amit Verma",
    designation: "Founding Member (2023)",
    department: "Engineering",
    bio: "One of the original founders who helped establish the organization's mission.",
    image: "AV"
  }
]

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-black mb-4">Our Team</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the dedicated individuals who drive Samarpana's mission forward with passion and commitment
          </p>
        </motion.div>

        <Tabs defaultValue="current" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
            <TabsTrigger value="current" className="text-lg py-3">Current Team</TabsTrigger>
            <TabsTrigger value="previous" className="text-lg py-3">Previous Members</TabsTrigger>
          </TabsList>

          <TabsContent value="current">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentTeam.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 group">
                    <CardContent className="p-6 text-center">
                      <motion.div
                        className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-saffron to-green rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {member.image}
                      </motion.div>
                      
                      <h3 className="text-xl font-bold text-black mb-2">{member.name}</h3>
                      <p className="text-saffron font-semibold mb-1">{member.designation}</p>
                      <p className="text-sm text-gray-600 mb-1">{member.department}</p>
                      <p className="text-sm text-gray-500 mb-4">{member.year}</p>
                      
                      {/* Bio appears on hover */}
                      <motion.div 
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={{ height: 0 }}
                        whileHover={{ height: 'auto' }}
                      >
                        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                          {member.bio}
                        </p>
                        
                        <div className="flex justify-center space-x-3">
                          <motion.a
                            href={`mailto:${member.contact.email}`}
                            className="text-gray-400 hover:text-saffron transition-colors duration-200"
                            whileHover={{ scale: 1.2 }}
                          >
                            <Mail className="w-5 h-5" />
                          </motion.a>
                          <motion.a
                            href={`tel:${member.contact.phone}`}
                            className="text-gray-400 hover:text-green transition-colors duration-200"
                            whileHover={{ scale: 1.2 }}
                          >
                            <Phone className="w-5 h-5" />
                          </motion.a>
                          <motion.a
                            href="#"
                            className="text-gray-400 hover:text-blue-600 transition-colors duration-200"
                            whileHover={{ scale: 1.2 }}
                          >
                            <Linkedin className="w-5 h-5" />
                          </motion.a>
                        </div>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="previous">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {previousTeam.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6 text-center">
                      <div className="w-20 h-20 mx-auto mb-4 bg-gray-300 rounded-full flex items-center justify-center text-white text-xl font-bold">
                        {member.image}
                      </div>
                      <h3 className="text-lg font-bold text-black mb-2">{member.name}</h3>
                      <p className="text-saffron font-semibold mb-1">{member.designation}</p>
                      <p className="text-sm text-gray-600 mb-3">{member.department}</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{member.bio}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}