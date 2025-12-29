'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Shield, Lock, Eye, Database, UserCheck, AlertCircle } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gray-50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <Shield className="h-10 w-10 text-blue-600" />
                <h1 className="text-4xl font-bold text-gray-900">Privacy Policy</h1>
              </div>
              <p className="text-lg text-gray-600">
                Kebijakan Privasi CAHYO ADI PRANATA - Reparasi Mobil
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
                  <UserCheck className="h-6 w-6 mr-2 text-blue-600" />
                  Pendahuluan
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Selamat datang di CAHYO ADI PRANATA - Reparasi Mobil. Kami sangat memahami 
                  pentingnya privasi dan keamanan data pribadi Anda. Kebijakan Privasi ini 
                  menjelaskan bagaimana kami mengumpulkan, menggunakan, melindungi, dan 
                  membagikan informasi pribadi Anda ketika menggunakan layanan reparasi mobil kami.
                </p>
              </section>

              {/* Data Collection */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Database className="h-6 w-6 mr-2 text-blue-600" />
                  Pengumpulan Data
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Data yang Kami Kumpulkan:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li><strong>Informasi Pribadi:</strong> Nama lengkap, alamat email, nomor telepon, alamat lengkap</li>
                      <li><strong>Informasi Kendaraan:</strong> Merek, model, tahun, nomor polisi, nomor rangka, nomor mesin</li>
                      <li><strong>Informasi Layanan:</strong> Riwayat servis, jenis perbaikan, suku cadang yang digunakan</li>
                      <li><strong>Informasi Pembayaran:</strong> Metode pembayaran, nomor rekening (jika diperlukan)</li>
                      <li><strong>Informasi Teknis:</strong> Data GPS (jika menggunakan layanan darurat), log aktivitas</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Cara Kami Mengumpulkan Data:</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      <li>Formulir pendaftaran online dan offline</li>
                      <li>Komunikasi telepon, email, dan WhatsApp</li>
                      <li>Kunjungan langsung ke workshop kami</li>
                      <li>Website dan media sosial kami</li>
                      <li>CCTV dan sistem keamanan di area workshop</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Data Usage */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Eye className="h-6 w-6 mr-2 text-blue-600" />
                  Penggunaan Data
                </h2>
                <p className="text-gray-700 mb-4">
                  Kami menggunakan data pribadi Anda untuk:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Memberikan layanan reparasi mobil yang berkualitas</li>
                  <li>Mengelola jadwal servis dan reminder</li>
                  <li>Komunikasi terkait status perbaikan kendaraan</li>
                  <li>Memproses pembayaran dan faktur</li>
                  <li>Memberikan garansi dan layanan purnajual</li>
                  <li>Meningkatkan kualitas layanan kami</li>
                  <li>Keperluan internal dan analisis bisnis</li>
                </ul>
              </section>

              {/* Data Protection */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Lock className="h-6 w-6 mr-2 text-blue-600" />
                  Perlindungan Data
                </h2>
                <div className="space-y-4">
                  <p className="text-gray-700">
                    Kami berkomitmen untuk melindungi data pribadi Anda dengan:
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <ul className="space-y-2 text-gray-700">
                      <li>✓ Enkripsi data sensitif</li>
                      <li>✓ Akses terbatas untuk otorisasi personil</li>
                      <li>✓ Sistem backup yang aman</li>
                      <li>✓ Firewall dan antivirus yang selalu update</li>
                      <li>✓ Audit keamanan berkala</li>
                      <li>✓ Pelatihan staf tentang keamanan data</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Data Sharing */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <AlertCircle className="h-6 w-6 mr-2 text-blue-600" />
                  Pembagian Data
                </h2>
                <p className="text-gray-700 mb-4">
                  Kami tidak akan menjual, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga 
                  tanpa persetujuan Anda, kecuali dalam kondisi berikut:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Diperlukan oleh hukum atau peraturan yang berlaku</li>
                  <li>Untuk melindungi hak, keamanan, atau properti kami</li>
                  <li>Dengan mitra bisnis tepercaya (misal: penyedia suku cadang)</li>
                  <li>Dalam kasus transfer bisnis (merger, akuisisi, dll)</li>
                  <li>Dengan persetujuan eksplisit dari Anda</li>
                </ul>
              </section>

              {/* Customer Rights */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Hak Anda sebagai Pelanggan</h2>
                <p className="text-gray-700 mb-4">
                  Sebagai pelanggan, Anda memiliki hak untuk:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Mengakses data pribadi yang kami simpan tentang Anda</li>
                  <li>Memperbaiki data yang tidak akurat</li>
                  <li>Menghapus data pribadi Anda (dengan pengecualian tertentu)</li>
                  <li>Menolak penggunaan data untuk tujuan pemasaran</li>
                  <li>Meminta salinan data pribadi Anda</li>
                  <li>Mengajukan keluhan tentang penggunaan data kami</li>
                </ul>
              </section>

              {/* Contact */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
                <p className="text-gray-700 mb-4">
                  Jika Anda memiliki pertanyaan atau keluhan tentang Kebijakan Privasi kami, 
                  silakan hubungi kami melalui:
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
                  </div>
                </div>
              </section>

              {/* Changes */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Perubahan Kebijakan</h2>
                <p className="text-gray-700">
                  Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. 
                  Setiap perubahan akan diinformasikan melalui website kami atau komunikasi langsung. 
                  Penggunaan layanan kami setelah perubahan berarti Anda menyetujui kebijakan yang diperbarui.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}