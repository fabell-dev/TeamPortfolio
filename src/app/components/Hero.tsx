import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 pt-20"
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-orange-500/10"></div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <h1 className="text-6xl md:text-7xl mb-6">
              Desarrollo Web{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500">
                Innovador.
              </span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 max-w-lg">
              Transformamos tus ideas en experiencias digitales excepcionales.
              Diseño moderno, código limpio y resultados que superan
              expectativas.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a href="#contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center gap-2 hover:shadow-lg hover:shadow-pink-500/50 transition-shadow"
                >
                  Comenzar Proyecto
                  <ArrowRight size={20} />
                </motion.button>
              </a>

              <a href="#portfolio">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 transition-colors"
                >
                  Ver Portafolio
                </motion.button>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-12">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="text-4xl mb-2 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
                  50+
                </div>
                <div className="text-gray-400">Proyectos Completados</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="text-4xl mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-orange-500">
                  98%
                </div>
                <div className="text-gray-400">Clientes Satisfechos</div>
              </div>
            </div>
          </motion.div>

          {/* Right illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 rounded-full blur-3xl opacity-30"></div>

              <ImageWithFallback
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop"
                alt="Web Development Illustration"
                className="relative z-10 w-full h-100 object-contain rounded-3xl"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated services ribbon */}
      <div className="absolute bottom-0 w-full bg-gradient-to-r from-gray-900/50 to-gray-800/50 backdrop-blur-md border-t border-white/10 py-4 overflow-hidden">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-8 whitespace-nowrap"
        >
          {[
            "Website Design",
            "Dashboard",
            "Development",
            "NFT Art",
            "Strategy",
            "Monitor Design",
            "Website Design",
            "Dashboard",
            "Development",
          ].map((service, i) => (
            <span key={i} className="text-white/60 flex items-center gap-2">
              {service}
              <span className="text-pink-500">✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
