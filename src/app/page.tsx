'use client';

import Header from '@/components/Header';
import HomePage from '@/components/HomePage';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <SmoothScroll />
      <Header />
      <main className="flex-1">
        <HomePage />
      </main>
      <Footer />
    </div>
  );
}