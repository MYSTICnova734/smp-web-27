'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CalendarDays, MapPin, Users, Clock } from 'lucide-react'

const events = [
  {
    id: 1,
    title: "Tribute Concert 2024",
    date: "2024-03-15",
    time: "6:00 PM",
    location: "University Auditorium",
    description: "A musical tribute to our brave martyrs featuring local artists and student performances.",
    registrations: 245,
    maxCapacity: 500,
    status: "upcoming",
    images: []
  },
  {
    id: 2,
    title: "Awareness Marathon",
    date: "2024-02-28",
    time: "7:00 AM",
    location: "City Central Park",
    description: "A 5K run to raise awareness about martyr families' needs.",
    registrations: 180,
    maxCapacity: 300,
    status: "completed",
    images: ["runner1.jpg", "runner2.jpg", "runner3.jpg"]
  },
  {
    id: 3,
    title: "Art Exhibition",
    date: "2024-04-20",
    time: "10:00 AM",
    location: "Student Center Gallery",
    description: "Student artwork honoring our heroes and their sacrifices.",
    registrations: 95,
    maxCapacity: 200,
    status: "upcoming",
    images: []
  }
]

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-black mb-4">Events & Timeline</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join us in our mission to support martyr families through meaningful events and initiatives
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                      event.status === 'upcoming' 
                        ? 'text-green bg-green-100' 
                        : 'text-gray-600 bg-gray-100'
                    }`}>
                      {event.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                    </span>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Registered</p>
                      <p className="text-lg font-bold text-saffron">
                        {event.registrations}/{event.maxCapacity}
                      </p>
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-black">
                    {event.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-gray-600">{event.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <CalendarDays className="w-4 h-4 mr-2 text-saffron" />
                        {new Date(event.date).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="w-4 h-4 mr-2 text-saffron" />
                        {event.time}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mr-2 text-saffron" />
                        {event.location}
                      </div>
                    </div>

                    {event.status === 'upcoming' ? (
                      <Button className="w-full bg-saffron hover:bg-orange-600 text-white">
                        Register Now
                      </Button>
                    ) : (
                      <Button variant="outline" className="w-full">
                        View Photos
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Timeline Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20"
        >
          <h2 className="text-3xl font-bold text-black text-center mb-12">Our Journey</h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-px h-full w-0.5 bg-saffron"></div>
            
            {events.map((event, index) => (
              <div key={event.id} className={`relative flex items-center mb-8 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}>
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-saffron rounded-full transform md:-translate-x-1/2 -translate-y-1/2"></div>
                <div className={`ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                }`}>
                  <Card className="hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-black mb-2">{event.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{event.description}</p>
                      <p className="text-sm font-medium text-saffron">
                        {new Date(event.date).toLocaleDateString('en-IN')}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}