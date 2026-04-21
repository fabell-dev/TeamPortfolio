import { ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

import miguelTattoo from "@/images/miguell-tattoo.png";
import alessaPortfolio from "@/images/alessa.png";
import dahu from "@/images/dahu-page.png";
import fitnessTracker from "@/images/fitness-tracker.png";
import ecomerce from "@/images/Ecommerce.png";

const projects = [
  {
    title: "Miguel Tattoo",
    category: "Frontend",
    description:
      "Este proyecto es una SPA construida con React + Vite que presenta la marca personal de Miguel Tattoo. Incluye navegación suave entre secciones, animaciones, galería visual con modal de imagen y un CTA directo a WhatsApp para agendar consultas.",
    image: miguelTattoo,
    color: "from-pink-500 to-rose-500",
    link: "https://miguel-tattoo.vercel.app/",
  },
  {
    title: "Strapi Ecommerce",
    category: "FullStack",
    description:
      "Una aplicación de e-commerce moderna y completa construida con Next.js 16, React 19, TypeScript y Strapi CMS. Incluye funcionalidades avanzadas como carrito de compras, pagos con Stripe, sistema de órdenes, reseñas de productos y más.",
    image: ecomerce,
    color: "from-blue-500 to-indigo-500",
    link: "https://strapi-e-commerce-vert.vercel.app",
  },
  {
    title: "Personal Portfolio for Web Designer",
    category: "Frontend",
    description:
      "Este proyecto es una landing de una sola pagina (single-page portfolio) construida con React + Vite. Incluye navegacion por secciones con scroll suave, animaciones de entrada, grillas responsivas, filtro de proyectos por categoria y formulario de contacto en modo demo.",
    image: alessaPortfolio,
    color: "from-orange-500 to-yellow-500",
    link: "https://personal-portfolio-alessa.vercel.app/",
  },

  // {
  //   title: "Dahu Page",
  //   category: "Frontend",
  //   description:
  //     "Página web corporativa interactiva para la promoción de un negocio, con galería de proyectos y formulario de contacto optimizado.",
  //   image: dahu,
  //   color: "from-green-500 to-lime-500",
  //   link: "https://dahu-page.vercel.app/",
  // },
  {
    title: "Fitness Tracker",
    category: "Frontend",
    description:
      "Aplicación móvil y web para seguimiento de ejercicios, nutrición y objetivos de salud con gráficos interactivos.",
    image: fitnessTracker,
    color: "from-purple-500 to-fuchsia-500",
    link: "https://fitness-tracker-app-fpc.vercel.app/",
  },
];

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-24 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl text-white mb-6">
            Nuestros{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500">
              Proyectos
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Casos de éxito que demuestran nuestra capacidad de transformar ideas
            en soluciones digitales impactantes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6 relative">
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-sm mb-3 bg-gradient-to-r ${project.color} text-white`}
                  >
                    {project.category}
                  </div>

                  <h3 className="text-2xl text-white mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>

                  <a href={project.link}>
                    <button className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors">
                      Ver Proyecto
                      <ExternalLink size={18} />
                    </button>
                  </a>
                </div>

                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none`}
                ></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
