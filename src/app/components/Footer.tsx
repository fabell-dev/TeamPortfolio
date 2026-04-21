import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-white/10 py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="text-2xl mb-4">
              <span className="text-white">Dev</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Team</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-sm">
              Transformamos ideas en experiencias digitales excepcionales.
              Tu socio de confianza en desarrollo web.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Github className="text-white" size={20} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Linkedin className="text-white" size={20} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Twitter className="text-white" size={20} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Mail className="text-white" size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white mb-4">Servicios</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Frontend</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Backend</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">UX/UI Design</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Apps Móviles</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Empresa</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Portafolio</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Contacto</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 text-center text-gray-400">
          <p>&copy; 2026 DevTeam. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
