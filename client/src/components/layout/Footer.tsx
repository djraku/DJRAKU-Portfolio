export default function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-2xl font-bold text-white mb-4">
          DJ<span className="text-primary">RAKU</span>
        </h2>
        <p className="text-gray-500 text-sm mb-8">
          Jaipur • Rajasthan • India
        </p>
        <p className="text-gray-600 text-xs">
          © {new Date().getFullYear()} DJRAKU. All rights reserved. <br/>
          Designed with ❤️ for the Night.
        </p>
      </div>
    </footer>
  );
}
