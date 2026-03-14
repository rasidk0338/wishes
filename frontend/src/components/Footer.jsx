export default function Footer() {
  return (
    <footer className="relative py-6 border-t border-white/5 bg-night-900/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-3">
          {/* Islamic Pattern Accent */}
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50" />
          
          {/* Copyright */}
          <p className="text-white/50 text-sm font-light tracking-wide leading-relaxed">
            © {new Date().getFullYear()} Eid Mubarak. Made with ❤️ and blessings.
          </p>
           {/* Decorative Element */}
          <p className="text-white/30 text-xs font-light italic leading-relaxed">
            🌙 May your days be filled with peace and joy best wishes from  @rasidkhan
          </p>
          {/* Creator Credit
          <p className="text-white/40 text-xs font-light tracking-wider leading-relaxed">
            @rasidkhan
          </p>
           */}
         
        </div>
      </div>
    </footer>
  );
}
