import logo from '../assets/logo.png'

export default function Footer() {
  return (
    <footer id="contacto" className="bg-violet-950 text-cream mt-12 py-10 border-t border-amber-400/20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <img src={logo} alt="Dark Hamster" className="w-16 h-16 object-contain" />
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-cream">Dark Hamster</h3>
              <p className="text-xs text-amber-300 italic">
                Aromaterapia y sahumerios
              </p>
            </div>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="https://wa.me/5491134498668" className="hover:text-amber-300 transition-colors">WhatsApp</a>
            <a href="https://instagram.com" className="hover:text-amber-300 transition-colors">Instagram</a> 
            <a href="mailto:hola@darkhamster.com" className="hover:text-amber-300 transition-colors">Email</a>
          </div>
        </div>
        <div className="border-t border-violet-800 mt-6 pt-6 text-center text-xs text-violet-300">
          © 2026 Dark Hamster. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}