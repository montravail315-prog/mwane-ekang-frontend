import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-900 text-white">
      {/* Header / Logo */}
      <header className="w-full p-6 flex justify-center">
        <h1 className="text-2xl font-bold tracking-wider uppercase">Mwane Ekang</h1>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center w-full max-w-md">
        <div className="mb-8 relative">
           {/* Decorative Element */}
           <div className="absolute -inset-4 bg-indigo-500/30 rounded-full blur-xl animate-pulse"></div>
           <div className="relative bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
             <svg className="text-4xl w-16 h-16 text-white mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
             </svg>
           </div>
        </div>

        <h2 className="text-4xl font-extrabold mb-4 leading-tight">
          Voyagez en toute <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400">sérénité</span>
        </h2>
        
        <p className="text-lg text-gray-300 mb-10">
          Réservez vos billets, suivez vos trajets et voyagez confortablement à travers le Gabon.
        </p>

        {/* Action Buttons */}
        <div className="w-full space-y-4">
          <Link href="/register" className="block w-full">
            <Button className="w-full bg-white text-indigo-900 hover:bg-gray-100 font-bold py-3 text-lg shadow-lg transform transition hover:scale-105">
              Commencer
            </Button>
          </Link>
          
          <Link href="/login" className="block w-full">
             <Button variant="outline" className="w-full border-white text-white hover:bg-white/10 py-3 text-lg">
              Se connecter
            </Button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()} Mwane Ekang. Tous droits réservés.</p>
      </footer>
    </div>
  );
}
