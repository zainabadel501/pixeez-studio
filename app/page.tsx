import Image from 'next/image';

import { Inter } from 'next/font/google'
const inter = Inter({ subsets: ['latin'] })
export default function ComingSoonPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#ffff] p-6 text-center text-white inter">
      {/* Container الرئيسي - يضمن التوسط المثالي */}
      <div className="flex flex-col items-center gap-12 max-w-2xl animate-fade-in-down">
        
        {/* قسم الشعار - متحرك وبارز في المنتصف */}
        <div className="relative group">
          {/* تأثير توهج خلف الشعار يعطي لمسة Luxury */}
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-purple-400 to-pink-300 opacity-20 group-hover:opacity-40 blur-2xl transition duration-500"></div>
          
          <Image
            src="/logo.png" // تأكدي من وجود الصورة في مجلد public
            alt="Pixeez Studio Logo"
            width={280} // العرض المناسب ليكون بارزاً
            height={280}
            className="relative rounded-full border border-neutral-800 p-3 shadow-2xl transition-transform duration-500 group-hover:scale-105"
            priority // لتحميل الشعار فوراً
          />
        </div>

        {/* قسم النصوص - Minimalism & Clear */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-neutral-100">
            Pixeez Studio
          </h1>
          <p className="text-xl md:text-2xl font-light tracking-wide text-neutral-400">
            We are crafting something <span className="text-purple-300 font-medium">amazing</span>.
         
          </p>
        </div>

        {/* Call to Action - زر بسيط وراقي */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <a
            href="mailto:zainabadel501@gmail.com" // عدلي الإيميل هنا
            className="rounded-full bg-white px-10 py-3 text-sm font-semibold text-black shadow-lg transition duration-300 hover:bg-neutral-200 hover:shadow-purple-500/20 active:scale-95"
          >
            Request a Consultation
          </a>
          <div
            className="flex items-center gap-3 rounded-full  bg-neutral-900/50 px-8 py-3 text-sm text-neutral-500"
          >
            <span>Launching Soon</span>
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
            </span>
          </div>
        </div>

        {/* Footer بسيط جداً - للمصداقية */}
        <footer className="absolute bottom-8 text-xs text-neutral-600 tracking-wider">
          &copy; {new Date().getFullYear()} Pixeez Studio. All rights reserved.
        </footer>
      </div>
    </main>
  );
}