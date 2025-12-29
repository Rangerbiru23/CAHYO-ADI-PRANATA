'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Wrench, 
  Settings, 
  Zap, 
  Shield, 
  Clock, 
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  Star,
  ArrowRight
} from 'lucide-react';

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const services = [
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Mesin Mobil",
      description: "Perbaikan mesin mobil untuk semua merek dan model. Dari tune-up hingga overhaul lengkap.",
      features: ["Tune-up", "Overhaul", "Diagnosa Komputer", "Perbaikan EFI"]
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Rem & Cakram",
      description: "Sistem pengereman yang optimal untuk keselamatan berkendara Anda.",
      features: ["Ganti Kampas Rem", "Cakram Rem", "Minyak Rem", "Master Cylinder"]
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "AC Mobil",
      description: "AC mobil yang dingin dan sehat untuk kenyamanan perjalanan Anda.",
      features: ["Isi Freon", "Service AC", "Ganti Kompresor", "Perbaikan Blower"]
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Ganti Oli",
      description: "Penggantian oli berkualitas untuk performa mesin yang maksimal.",
      features: ["Oli Mesin", "Oli Transmisi", "Filter Oli", "Ganti Filter"]
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Body Repair",
      description: "Perbaikan body mobil dari benturan ringan hingga berat.",
      features: ["Cat Mobil", "Ketok Magic", "Perbaikan Dempul", "Polishing"]
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: "General Service",
      description: "Servis berkala untuk menjaga performa dan umur kendaraan Anda.",
      features: ["Servis Berkala", "Spooring", "Balancing", "Cek Kelistrikan"]
    }
  ];

  const benefits = [
    "Mekanik berpengalaman dan bersertifikat",
    "Menggunakan suku cadang original",
    "Garansi layanan hingga 6 bulan",
    "Harga transparan dan kompetitif",
    "Layanan darurat 24/7",
    "Workshop modern dan lengkap"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple form validation
    if (!formData.name || !formData.phone || !formData.email || !formData.message) {
      alert('Mohon lengkapi semua field yang diperlukan');
      return;
    }
    
    // Create WhatsApp message
    const whatsappMessage = `Halo CAHYO ADI PRANATA, saya ingin konsultasi reparasi mobil:\n\nNama: ${formData.name}\nTelepon: ${formData.phone}\nEmail: ${formData.email}\nPesan: ${formData.message}`;
    
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/6285285703497?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
    
    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          <img 
            src="/hero-workshop.jpg" 
            alt="Car Repair Workshop"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <div className="mb-6">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Wrench className="h-12 w-12 text-blue-400" />
              <h1 className="text-5xl md:text-7xl font-bold">CAHYO ADI PRANATA</h1>
            </div>
            <p className="text-2xl md:text-3xl text-blue-300 font-semibold mb-4">
              REPARASI MOBIL PROFESSIONAL
            </p>
          </div>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Solusi terpercaya untuk semua kebutuhan perbaikan mobil Anda di Samarinda
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg">
              <Phone className="mr-2 h-5 w-5" />
              Hubungi Sekarang
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg">
              Lihat Layanan
            </Button>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowRight className="h-8 w-8 text-white rotate-90" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Mengapa Memilih <span className="text-blue-600">CAHYO ADI PRANATA</span>?
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Dengan pengalaman lebih dari 10 tahun dalam industri reparasi mobil, kami telah 
                membangun reputasi sebagai bengkel mobil terpercaya di Samarinda. Tim mekanik 
                kami yang profesional siap memberikan layanan terbaik untuk kendaraan Anda.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-gray-700 font-medium">4.9/5 - 500+ Pelanggan Puas</span>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/service-image.jpg" 
                alt="Professional Car Service"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-lg shadow-xl">
                <div className="text-3xl font-bold mb-2">10+ Tahun</div>
                <div className="text-sm">Pengalaman dalam Reparasi Mobil</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Layanan <span className="text-blue-600">Reparasi Mobil</span> Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kami menyediakan layanan reparasi mobil lengkap untuk semua merek dan model 
              dengan standar kualitas tertinggi
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                  <p className="text-gray-600">{service.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Hubungi <span className="text-blue-600">Kami</span>
            </h2>
            <p className="text-xl text-gray-600">
              Siap membantu Anda dengan layanan reparasi mobil terbaik
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Informasi Kontak</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Phone className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Telepon</p>
                      <p className="text-gray-600">0852-8570-3497</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Mail className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Email</p>
                      <p className="text-gray-600">cahyoadipra@outlook.co.id</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <MapPin className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Alamat</p>
                      <p className="text-gray-600">
                        JL.TRIKORA RT.04 KEC.PALARAN KEL.RAWA MAKMUR, 
                        Desa/Kelurahan Rawa Makmur, Kec. Palaran, 
                        Kota Samarinda, Provinsi Kalimantan Timur
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-600 text-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold mb-4">Jam Operasional</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Senin - Sabtu:</span>
                    <span className="font-semibold">08:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Minggu:</span>
                    <span className="font-semibold">09:00 - 15:00</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-blue-700 rounded-lg">
                  <p className="text-sm">
                    <strong>Layanan Darurat:</strong> Tersedia 24/7 untuk pelanggan setia
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Kirim Pesan</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nomor Telepon
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pesan
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  ></textarea>
                </div>
                
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3">
                  Kirim Pesan
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}