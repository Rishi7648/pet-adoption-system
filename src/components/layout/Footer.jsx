import { Link } from 'react-router-dom';
import {
  PawPrint,
  Mail,
  Phone,
  MapPin,
  Heart,
  ArrowRight,
} from 'lucide-react';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Available Pets', path: '/pets' },
  { name: 'Give for Adoption', path: '/give-adoption' },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 border-t border-orange-100 dark:border-gray-700">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-8">
          {/* Column 1: About PetPal */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <PawPrint className="w-7 h-7 text-orange-500" />

              <span className="text-xl font-extrabold bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
                PetPal
              </span>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Connecting loving homes with pets in need. We believe every animal deserves a
              second chance at happiness. Join our community and help make a difference, one
              adoption at a time.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path + link.name}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />

                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-4">
              Contact Info
            </h3>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-orange-500" />
                </div>

                <div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                    Address
                  </p>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    123 Pawsome Lane
                    <br />
                    Pet City, PC 12345
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-orange-500" />
                </div>

                <div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                    Phone
                  </p>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    +1 (555) 123-4567
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-orange-500" />
                </div>

                <div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                    Email
                  </p>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    hello@petpal.com
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-orange-200/60 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              &copy; {new Date().getFullYear()} PetPal. All rights reserved.
            </p>

            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> for pets
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}