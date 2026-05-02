'use client';

import Link from 'next/link';
import { Menu, X, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <UtensilsCrossed className="h-8 w-8 text-orange-600" />
              <span className="text-2xl font-bold text-gray-900 tracking-tight">Cita Rasa</span>
            </Link>
          </div>
          
          <div className="hidden lg:flex items-center space-x-6">
            <Link href="#beranda" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Beranda</Link>
            <Link href="#tentang" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Tentang Kami</Link>
            <Link href="#menu" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Menu</Link>
            <Link href="#promo" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Promo</Link>
            <Link href="#testimoni" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Testimoni</Link>
            <Link href="#galeri" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Galeri</Link>
            <Link href="#lokasi" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Lokasi</Link>
            <Link href="#reservasi" className="bg-orange-600 text-white px-6 py-2 rounded-full font-medium hover:bg-orange-700 transition-colors shadow-md hover:shadow-lg">
              Reservasi
            </Link>
          </div>

          <div className="flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="#beranda" className="block px-3 py-2 text-gray-700 hover:text-orange-600 font-medium">Beranda</Link>
            <Link href="#tentang" className="block px-3 py-2 text-gray-700 hover:text-orange-600 font-medium">Tentang Kami</Link>
            <Link href="#menu" className="block px-3 py-2 text-gray-700 hover:text-orange-600 font-medium">Menu</Link>
            <Link href="#promo" className="block px-3 py-2 text-gray-700 hover:text-orange-600 font-medium">Promo</Link>
            <Link href="#testimoni" className="block px-3 py-2 text-gray-700 hover:text-orange-600 font-medium">Testimoni</Link>
            <Link href="#galeri" className="block px-3 py-2 text-gray-700 hover:text-orange-600 font-medium">Galeri</Link>
            <Link href="#lokasi" className="block px-3 py-2 text-gray-700 hover:text-orange-600 font-medium">Lokasi</Link>
            <Link href="#reservasi" className="block px-3 py-2 text-orange-600 font-medium">Reservasi</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
