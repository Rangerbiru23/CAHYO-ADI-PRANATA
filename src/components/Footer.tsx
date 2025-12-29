import Link from 'next/link';
import { Phone, Mail, MapPin, Wrench, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src="/logo.png" 
                alt="CAHYO ADI PRANATA Logo" 
                className="h-10 w-10 object-contain"
              />
              <div>
                <h3 className="text-xl font-bold">CAHYO ADI PRANATA</h3>
                <p className="text-sm text-blue-400">REPARASI MOBIL</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm">
              Layanan reparasi mobil profesional dan terpercaya di Samarinda. 
              Kami siap membantu Anda untuk semua kebutuhan perbaikan kendaraan Anda.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Layanan Kami</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#services" className="text-gray-300 hover:text-blue-400 transition-colors">Mesin Mobil</Link></li>
              <li><Link href="#services" className="text-gray-300 hover:text-blue-400 transition-colors">Rem & Cakram</Link></li>
              <li><Link href="#services" className="text-gray-300 hover:text-blue-400 transition-colors">AC Mobil</Link></li>
              <li><Link href="#services" className="text-gray-300 hover:text-blue-400 transition-colors">Ganti Oli</Link></li>
              <li><Link href="#services" className="text-gray-300 hover:text-blue-400 transition-colors">Body Repair</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Kontak Kami</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">0852-8570-3497</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">cahyoadipra@outlook.co.id</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-blue-400 mt-1" />
                <span className="text-gray-300">
                  JL.TRIKORA RT.04 KEC.PALARAN KEL.RAWA MAKMUR, Samarinda
                </span>
              </div>
            </div>
          </div>

          {/* Working Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Jam Operasional</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">Senin - Sabtu: 08:00 - 18:00</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">Minggu: 09:00 - 15:00</span>
              </div>
              <div className="mt-4 p-3 bg-blue-900 rounded-lg">
                <p className="text-xs text-blue-200">
                  Layanan darurat tersedia 24/7 untuk pelanggan setia
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © 2024 CAHYO ADI PRANATA - Reparasi Mobil. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-blue-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-blue-400 transition-colors">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}