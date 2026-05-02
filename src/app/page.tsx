import Image from "next/image";
import { menus } from "@/data/menus";
import { testimonials, promos } from "@/data/extras";
import { galleryImages } from "@/data/gallery";
import Navbar from "@/components/Navbar";
import { MapPin, Phone, Clock, Star, CalendarDays, Users } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-50 font-sans">
      <Navbar />

      {/* Hero Section */}
      <section id="beranda" className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Suasana Restoran"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg">
            Sajian Autentik,<br />Rasa Nusantara
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto drop-shadow">
            Nikmati pengalaman kuliner tak terlupakan dengan resep warisan leluhur yang disajikan dalam balutan suasana modern dan elegan.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#menu" className="bg-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-700 transition-all shadow-lg hover:shadow-orange-600/30 text-lg">
              Lihat Menu
            </a>
            <a href="#reservasi" className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-all text-lg">
              Reservasi Meja
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Chef Memasak"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 font-semibold rounded-full text-sm mb-6">
                Tentang Kami
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Dedikasi Kami Pada Kualitas & Rasa
              </h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Berdiri sejak tahun 2010, Cita Rasa hadir dengan filosofi sederhana: menyajikan hidangan Nusantara dengan bahan baku lokal terbaik. Setiap resep kami merupakan warisan keluarga yang telah disempurnakan selama bertahun-tahun.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Kami percaya bahwa makanan bukan sekadar pengisi perut, melainkan medium untuk merajut kebersamaan dan merayakan kehidupan.
              </p>
              <div className="flex items-center space-x-12">
                <div>
                  <h4 className="text-4xl font-bold text-orange-600 mb-2">15+</h4>
                  <p className="text-gray-500 font-medium">Tahun Pengalaman</p>
                </div>
                <div>
                  <h4 className="text-4xl font-bold text-orange-600 mb-2">50+</h4>
                  <p className="text-gray-500 font-medium">Menu Pilihan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 font-semibold rounded-full text-sm mb-6">
              Menu Andalan
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Cita Rasa yang Menggugah Selera
            </h2>
            <p className="text-gray-600 text-lg">
              Pilihan hidangan terbaik dari chef kami, disiapkan segar setiap hari khusus untuk Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menus.map((menu) => (
              <div key={menu.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={menu.image}
                    alt={menu.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-orange-600">
                    {menu.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{menu.name}</h3>
                    <span className="text-lg font-bold text-orange-600">{menu.price}</span>
                  </div>
                  <p className="text-gray-600 line-clamp-2">{menu.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-900 hover:text-white transition-colors">
              Lihat Menu Lengkap
            </button>
          </div>
        </div>
      </section>

      {/* Promo & Berita Section */}
      <section id="promo" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 font-semibold rounded-full text-sm mb-6">
              Promo & Berita
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Penawaran Spesial Untuk Anda
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {promos.map((promo) => (
              <div key={promo.id} className="flex flex-col sm:flex-row bg-neutral-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="relative w-full sm:w-2/5 h-48 sm:h-auto">
                  <Image
                    src={promo.image}
                    alt={promo.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                  <span className="text-sm font-semibold text-orange-600 mb-2">{promo.date}</span>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{promo.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{promo.description}</p>
                  <button className="text-gray-900 font-semibold text-sm hover:text-orange-600 self-start transition-colors flex items-center">
                    Cek Detail <span className="ml-2">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni Section */}
      <section id="testimoni" className="py-24 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-1.5 bg-gray-800 text-orange-400 font-semibold rounded-full text-sm mb-6">
              Testimonial Pelanggan
            </div>
            <h2 className="text-4xl font-bold mb-6">
              Apa Kata Mereka Tentang Kami?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testi) => (
              <div key={testi.id} className="bg-gray-800 p-8 rounded-2xl">
                <div className="flex text-orange-400 mb-6">
                  {[...Array(testi.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-8 italic">&quot;{testi.content}&quot;</p>
                <div className="flex items-center">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
                    <Image
                      src={testi.image}
                      alt={testi.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold">{testi.name}</h4>
                    <p className="text-gray-400 text-sm">{testi.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservasi Form Section */}
      <section id="reservasi" className="py-24 bg-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-2/5 bg-orange-600 p-10 text-white flex flex-col justify-center">
              <h3 className="text-3xl font-bold mb-4">Pesan Meja Anda</h3>
              <p className="text-orange-100 mb-8">
                Pastikan Anda mendapatkan tempat terbaik untuk momen spesial. Kami sarankan reservasi H-1.
              </p>
              <div className="space-y-6">
                <div className="flex items-center">
                  <Phone className="w-6 h-6 mr-4 text-orange-200" />
                  <span>+62 812 3456 7890</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-6 h-6 mr-4 text-orange-200" />
                  <span>09:00 - 23:00 WIB</span>
                </div>
              </div>
            </div>
            
            <div className="md:w-3/5 p-10">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nomor Telepon</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all" placeholder="0812xxx" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tanggal</label>
                    <div className="relative">
                      <CalendarDays className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                      <input type="date" className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah Orang</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                      <select className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all appearance-none bg-white">
                        <option>2 Orang</option>
                        <option>3 - 4 Orang</option>
                        <option>5 - 8 Orang</option>
                        <option>Lebih dari 8 Orang</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Catatan Khusus (Opsional)</label>
                  <textarea rows={3} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all resize-none" placeholder="Misal: Ulang tahun, minta kursi dekat jendela..."></textarea>
                </div>

                <button type="button" className="w-full bg-gray-900 text-white font-bold py-4 rounded-lg hover:bg-orange-600 transition-colors shadow-md">
                  Kirim Permintaan Reservasi
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Galeri Section */}
      <section id="galeri" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 font-semibold rounded-full text-sm mb-6">
              Galeri
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Suasana & Hidangan
            </h2>
            <p className="text-gray-600 text-lg">
              Intip suasana restoran dan beberapa highlight menu favorit pelanggan.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img) => (
              <a
                key={img.id}
                href={img.src}
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-square overflow-hidden rounded-2xl bg-neutral-100"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Info & Footer */}
      <section id="lokasi" className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start md:col-span-2">
              <div className="bg-gray-800 p-4 rounded-full mb-6">
                <MapPin className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold mb-4">Lokasi Kami</h3>
              <p className="text-gray-400 mb-6">
                Jl. Jendral Sudirman No. 123<br />
                Jakarta Pusat, 10220<br />
                Indonesia
              </p>
              
              <div className="w-full h-64 rounded-xl overflow-hidden shadow-lg border border-gray-800 relative group">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.24089423605!2d106.74900010996845!3d-6.229746487532297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x100c5e82dd4b820!2sJakarta!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="filter grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                ></iframe>
              </div>
              
              <a 
                href="https://maps.google.com/?q=Jakarta" 
                target="_blank" 
                rel="noreferrer"
                className="mt-6 border border-orange-500 text-orange-500 px-6 py-2 rounded-full font-medium hover:bg-orange-500 hover:text-white transition-colors"
              >
                Buka di Google Maps
              </a>
            </div>
            
            <div className="flex flex-col space-y-12 md:col-span-1">
              <div className="flex flex-col items-center md:items-start">
                <div className="bg-gray-800 p-4 rounded-full mb-6">
                  <Clock className="h-8 w-8 text-orange-500" />
                </div>
                <h3 className="text-xl font-bold mb-4">Jam Buka</h3>
                <p className="text-gray-400">Senin - Jumat: 10:00 - 22:00<br />Sabtu - Minggu: 09:00 - 23:00</p>
              </div>

              <div id="kontak" className="flex flex-col items-center md:items-start">
                <div className="bg-gray-800 p-4 rounded-full mb-6">
                  <Phone className="h-8 w-8 text-orange-500" />
                </div>
                <h3 className="text-xl font-bold mb-4">Kontak & Reservasi</h3>
                <p className="text-gray-400 mb-2">Telepon: +62 21 555 1234</p>
                <p className="text-gray-400 mb-6">WhatsApp: +62 812 3456 7890</p>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Instagram
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Restoran Cita Rasa. All rights reserved.
          </div>
        </div>
      </section>
    </main>
  );
}