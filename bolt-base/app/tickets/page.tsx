'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { QrCode, User, Key, Ticket, CheckCircle } from 'lucide-react'

export default function TicketsPage() {
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [registrationForm, setRegistrationForm] = useState({
    name: '',
    email: '',
    phone: '',
    event: 'tribute-concert'
  })
  const [ticketGenerated, setTicketGenerated] = useState(false)
  const [ticketNumber, setTicketNumber] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (loginForm.username && loginForm.password) {
      setIsLoggedIn(true)
    }
  }

  const handleRegistration = (e: React.FormEvent) => {
    e.preventDefault()
    const ticket = `SMP${Date.now().toString().slice(-6)}`
    setTicketNumber(ticket)
    setTicketGenerated(true)
  }

  const events = [
    { id: 'tribute-concert', name: 'Tribute Concert 2024', date: '2024-03-15', price: '₹200' },
    { id: 'awareness-marathon', name: 'Awareness Marathon', date: '2024-02-28', price: '₹100' },
    { id: 'art-exhibition', name: 'Art Exhibition', date: '2024-04-20', price: '₹50' }
  ]

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-md mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-saffron rounded-full flex items-center justify-center">
                  <Key className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl text-black">Login to Ticketing System</CardTitle>
                <p className="text-gray-600">Access your tickets and register for events</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                      Username
                    </label>
                    <Input
                      id="username"
                      value={loginForm.username}
                      onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                      placeholder="Enter your username"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <Input
                      id="password"
                      type="password"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                      placeholder="Enter your password"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-saffron hover:bg-orange-600 text-white">
                    Login
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-black mb-4">Event Ticketing System</h1>
          <p className="text-xl text-gray-600">Register for events and manage your tickets</p>
        </motion.div>

        <Tabs defaultValue="register" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="register">Register</TabsTrigger>
            <TabsTrigger value="verify">Verify Ticket</TabsTrigger>
            <TabsTrigger value="scanner">QR Scanner</TabsTrigger>
          </TabsList>

          <TabsContent value="register" className="mt-8">
            {!ticketGenerated ? (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-black flex items-center">
                    <Ticket className="w-6 h-6 mr-2 text-saffron" />
                    Event Registration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleRegistration} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name
                        </label>
                        <Input
                          id="name"
                          value={registrationForm.name}
                          onChange={(e) => setRegistrationForm({...registrationForm, name: e.target.value})}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address
                        </label>
                        <Input
                          id="email"
                          type="email"
                          value={registrationForm.email}
                          onChange={(e) => setRegistrationForm({...registrationForm, email: e.target.value})}
                          placeholder="Enter your email"
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        value={registrationForm.phone}
                        onChange={(e) => setRegistrationForm({...registrationForm, phone: e.target.value})}
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="event" className="block text-sm font-medium text-gray-700 mb-2">
                        Select Event
                      </label>
                      <select
                        id="event"
                        value={registrationForm.event}
                        onChange={(e) => setRegistrationForm({...registrationForm, event: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-saffron focus:border-transparent"
                        required
                      >
                        {events.map((event) => (
                          <option key={event.id} value={event.id}>
                            {event.name} - {event.date} ({event.price})
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <Button type="submit" className="w-full bg-saffron hover:bg-orange-600 text-white py-3 text-lg">
                      Register & Generate Ticket
                    </Button>
                  </form>
                </CardContent>
              </Card>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-2 border-green">
                  <CardHeader className="text-center bg-green text-white">
                    <CheckCircle className="w-16 h-16 mx-auto mb-4" />
                    <CardTitle className="text-2xl">Registration Successful!</CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 text-center">
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-black mb-2">Your Ticket Number</h3>
                      <div className="text-3xl font-mono font-bold text-saffron bg-gray-100 p-4 rounded-lg inline-block">
                        {ticketNumber}
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <div className="w-32 h-32 mx-auto bg-gray-200 rounded-lg flex items-center justify-center">
                        <QrCode className="w-16 h-16 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-600 mt-2">QR Code for quick verification</p>
                    </div>
                    
                    <div className="text-left bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-black mb-2">Event Details:</h4>
                      <p><strong>Name:</strong> {registrationForm.name}</p>
                      <p><strong>Event:</strong> {events.find(e => e.id === registrationForm.event)?.name}</p>
                      <p><strong>Date:</strong> {events.find(e => e.id === registrationForm.event)?.date}</p>
                      <p><strong>Ticket ID:</strong> {ticketNumber}</p>
                    </div>
                    
                    <Button 
                      onClick={() => {setTicketGenerated(false); setRegistrationForm({name: '', email: '', phone: '', event: 'tribute-concert'})}}
                      className="mt-4 bg-saffron hover:bg-orange-600 text-white"
                    >
                      Register for Another Event
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </TabsContent>

          <TabsContent value="verify" className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-black flex items-center">
                  <CheckCircle className="w-6 h-6 mr-2 text-green" />
                  Ticket Verification
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="ticketId" className="block text-sm font-medium text-gray-700 mb-2">
                      Ticket ID
                    </label>
                    <Input
                      id="ticketId"
                      placeholder="Enter ticket ID (e.g., SMP123456)"
                      className="text-center text-lg font-mono"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="holderName" className="block text-sm font-medium text-gray-700 mb-2">
                      Ticket Holder Name
                    </label>
                    <Input
                      id="holderName"
                      placeholder="Enter full name as registered"
                    />
                  </div>
                  
                  <Button className="w-full bg-green hover:bg-green-600 text-white py-3 text-lg">
                    Verify Ticket
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="scanner" className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-black flex items-center">
                  <QrCode className="w-6 h-6 mr-2 text-saffron" />
                  QR Code Scanner
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-6">
                  <div className="w-64 h-64 mx-auto bg-gray-200 rounded-lg flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <QrCode className="w-16 h-16 mx-auto mb-4" />
                      <p>QR Scanner View</p>
                      <p className="text-sm">Camera access required</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <Button className="w-full bg-saffron hover:bg-orange-600 text-white">
                      Start Camera
                    </Button>
                    <p className="text-sm text-gray-600">
                      Position the QR code within the frame to scan automatically
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}