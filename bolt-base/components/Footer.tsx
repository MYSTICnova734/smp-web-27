'use client'

import Link from 'next/link'
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react'
import AnimatedLogo from './AnimatedLogo'

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <AnimatedLogo size={50} />
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Samarpana is a student-run initiative dedicated to supporting the families of our brave martyrs through fundraising, awareness campaigns, and community building.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-saffron transition-colors duration-200">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-saffron transition-colors duration-200">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-saffron transition-colors duration-200">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'Events', 'About Us', 'Our Team', 'Sponsors', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    href={`/${item.toLowerCase().replace(' ', '')}`}
                    className="text-gray-300 hover:text-saffron transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-saffron" />
                <span className="text-gray-300">contact@samarpana.org</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-saffron" />
                <span className="text-gray-300">+91 98765 43210</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-saffron mt-1" />
                <span className="text-gray-300">
                  Student Center, University Campus<br/>
                  New Delhi, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-300">
            &copy; 2024 Samarpana. All rights reserved. Made with ❤️ for our heroes.
          </p>
        </div>
      </div>
    </footer>
  )
}