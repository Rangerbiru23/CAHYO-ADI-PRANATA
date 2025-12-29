'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FileText, Shield, Clock, AlertTriangle, CheckCircle, Gavel } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gray-50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <FileText className="h-10 w-10 text-blue-600" />
                <h1 className="text-4xl font-bold text-gray-900">Terms and Conditions</h1>
              </div>
              <p className="text-lg text-gray-600">
                Syarat dan Ketentuan Layanan CAHYO ADI PRANATA - Reparasi Mobil
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>

            {/* Content */}
            <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
              {/* Introduction */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Gavel className="h-6 w-6 mr-2 text-blue-600" />
                  Pendahuluan
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Selamat datang di CAHYO ADI PRANATA - Reparasi Mobil. Syarat dan Ketentuan ini 
                  mengatur penggunaan layanan reparasi mobil yang kami sediakan. Dengan menggunakan 
                  layanan kami, Anda setuju untuk mematuhi syarat dan ketentuan yang berlaku.
                </p>
              </section>

              {/* Service Terms */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <CheckCircle className="h-6 w-6 mr-2 text-blue-600" />
                  Syarat Layanan
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Kelayakan Layanan:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>Usia minimal 18 tahun atau dengan persetujuan orang tua/wali</li>
                      <li>Memiliki SIM yang masih berlaku untuk kendaraan yang akan diservis</li>
                      <li>Kendaraan dalam kondisi legal (STNK dan pajak berlaku)</li>
                      <li>Bukan kendaraan hasil kejahatan atau dalam sengketa hukum</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Prosedur Pemesanan:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>Pemesanan dapat dilakukan melalui telepon, WhatsApp, atau langsung ke workshop</li>
                      <li>Customer service akan mengkonfirmasi jadwal dan estimasi biaya</li>
                      <li>Pelanggan wajib membawa kendaraan sesuai jadwal yang disepakati</li>
                      <li>Pembatalan harus dilakukan minimal 2 jam sebelum jadwal</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Pricing and Payment */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Clock className="h-6 w-6 mr-2 text-blue-600" />
                  Harga dan Pembayaran
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Struktur Harga:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>Harga jasa sesuai dengan jenis perbaikan dan kompleksitas kerja</li>
                      <li>Harga suku cadang mengikuti harga pasar yang berlaku</li>
                      <li>Estimasi biaya akan diberikan sebelum perbaikan dimulai</li>
                      <li>Perubahan biaya akan dikonfirmasi terlebih dahulu kepada pelanggan</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Metode Pembayaran:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>Tunai (Cash)</li>
                      <li>Transfer Bank (BCA, Mandiri, BNI, BRI)</li>
                      <li>E-Wallet (GoPay, OVO, DANA)</li>
                      <li>Kartu Kredit/Debit (dengan minimal transaksi tertentu)</li>
                      <li>Pembayaran dapat dilakukan saat pengambilan kendaraan</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Warranty */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Shield className="h-6 w-6 mr-2 text-blue-600" />
                  Garansi Layanan
                </h2>
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">Garansi Jasa:</h3>
                      <ul className="space-y-2 text-gray-700">
                        <li>✓ Perbaikan umum: 1 bulan atau 1,000 km</li>
                        <li>✓ Perbaikan mesin: 3 bulan atau 5,000 km</li>
                        <li>✓ Ganti oli: 1 bulan atau 1,000 km</li>
                        <li>✓ Service AC: 1 bulan</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">Garansi Suku Cadang:</h3>
                      <ul className="space-y-2 text-gray-700">
                        <li>✓ Suku cadang original: 6 bulan</li>
                        <li>✓ Suku cadang OEM: 3 bulan</li>
                        <li>✓ Suku cadang aftermarket: 1 bulan</li>
                      </ul>
                    </div>
                    
                    <div className="mt-4 p-3 bg-yellow-100 rounded-lg border border-yellow-300">
                      <p className="text-sm text-gray-700">
                        <strong>Catatan:</strong> Garansi tidak berlaku jika kerusakan disebabkan oleh 
                        kesalahan penggunaan, kecelakaan, atau modifikasi tidak resmi.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Limitations */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <AlertTriangle className="h-6 w-6 mr-2 text-blue-600" />
                  Keterbatasan dan Penolakan
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Layanan yang Tidak Disediakan:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>Modifikasi ilegal atau melanggar hukum</li>
                      <li>Perbaikan kendaraan curian atau dalam sengketa</li>
                      <li>Perbaikan yang membahayakan keselamatan teknisi</li>
                      <li>Layanan di luar jam operasional (kecuali darurat)</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Batas Tanggung Jawab:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>Kami tidak bertanggung jawab atas barang pribadi yang tertinggal di kendaraan</li>
                      <li>Kami tidak bertanggung jawab atas kerusakan akibat kecelakaan setelah pengambilan kendaraan</li>
                      <li>Maksimal tanggung jawab sebesar nilai biaya perbaikan</li>
                      <li>Force majeure (bencana alam, kerusuhan, dll) di luar kontrol kami</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Customer Responsibilities */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Tanggung Jawab Pelanggan</h2>
                <p className="text-gray-700 mb-4">
                  Sebagai pelanggan, Anda bertanggung jawab untuk:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Memberikan informasi yang akurat tentang kondisi kendaraan</li>
                  <li>Menyediakan dokumen kendaraan yang lengkap dan valid</li>
                  <li>Meminimalkan barang berharga di dalam kendaraan</li>
                  <li>Mengambil kendaraan sesuai jadwal yang disepakati</li>
                  <li>Melakukan pembayaran tepat waktu</li>
                  <li>Memberikan feedback untuk peningkatan layanan</li>
                  <li>Mematuhi peraturan workshop yang berlaku</li>
                </ul>
              </section>

              {/* Dispute Resolution */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Penyelesaian Sengketa</h2>
                <div className="space-y-4">
                  <p className="text-gray-700">
                    Jika terjadi perselisihan antara pelanggan dan CAHYO ADI PRANATA, penyelesaian akan dilakukan melalui:
                  </p>
                  <ol className="list-decimal list-inside space-y-2 text-gray-700">
                    <li><strong>Musyawarah:</strong> Diskusi langsung antara pelanggan dan manajemen</li>
                    <li><strong>Mediasi:</strong> Melibatkan pihak ketiga yang netral jika diperlukan</li>
                    <li><strong>Legal:</strong> Penyelesaian melalui jalur hukum sebagai upaya terakhir</li>
                  </ol>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">
                      <strong>Informasi Kontak untuk Pengaduan:</strong><br/>
                      Email: cahyoadipra@outlook.co.id<br/>
                      Telepon: 0852-8570-3497<br/>
                      Alamat: JL.TRIKORA RT.04 KEC.PALARAN KEL.RAWA MAKMUR, Samarinda
                    </p>
                  </div>
                </div>
              </section>

              {/* Changes */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Perubahan Syarat dan Ketentuan</h2>
                <p className="text-gray-700">
                  CAHYO ADI PRANATA berhak mengubah Syarat dan Ketentuan ini sewaktu-waktu. 
                  Perubahan akan diinformasikan melalui website, media sosial, atau komunikasi langsung. 
                  Penggunaan layanan setelah perubahan berarti Anda menyetujui syarat yang diperbarui.
                </p>
              </section>

              {/* Contact */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
                <p className="text-gray-700 mb-4">
                  Untuk pertanyaan atau klarifikasi tentang Syarat dan Ketentuan ini, silakan hubungi:
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="space-y-3">
                    <div>
                      <strong>Email:</strong> cahyoadipra@outlook.co.id
                    </div>
                    <div>
                      <strong>Telepon:</strong> 0852-8570-3497
                    </div>
                    <div>
                      <strong>Alamat:</strong> JL.TRIKORA RT.04 KEC.PALARAN KEL.RAWA MAKMUR, 
                      Desa/Kelurahan Rawa Makmur, Kec. Palaran, Kota Samarinda, Provinsi Kalimantan Timur
                    </div>
                    <div>
                      <strong>Jam Operasional:</strong> Senin-Sabtu 08:00-18:00, Minggu 09:00-15:00
                    </div>
                  </div>
                </div>
              </section>

              {/* Agreement */}
              <section className="border-t pt-8">
                <div className="text-center">
                  <p className="text-gray-700 mb-4">
                    Dengan menggunakan layanan CAHYO ADI PRANATA - Reparasi Mobil, 
                    Anda menyatakan telah membaca, memahami, dan menyetujui 
                    Syarat dan Ketentuan ini.
                  </p>
                  <div className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg">
                    <strong>CAHYO ADI PRANATA</strong><br/>
                    Reparasi Mobil Terpercaya di Samarinda
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}