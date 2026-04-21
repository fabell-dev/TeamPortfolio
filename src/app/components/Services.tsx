import {
  Code2,
  Palette,
  Smartphone,
  Rocket,
  Database,
  LineChart,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: Code2,
    title: "Desarrollo Frontend",
    description:
      "Interfaces modernas y responsivas con React, Vue y las últimas tecnologías web.",
    features: ["React & Next.js", "Tailwind CSS", "Animaciones fluidas"],
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Database,
    title: "Desarrollo Backend",
    description:
      "APIs robustas y escalables con arquitectura de microservicios.",
    features: ["Node.js & Express", "PostgreSQL & MongoDB", "REST & GraphQL"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Palette,
    title: "Diseño UX/UI",
    description:
      "Experiencias de usuario intuitivas con diseños visuales impactantes.",
    features: ["Figma & Adobe XD", "Design Systems", "Prototipado interactivo"],
    color: "from-purple-500 to-indigo-500",
  },
  {
    icon: Smartphone,
    title: "Apps Móviles",
    description: "Aplicaciones nativas y multiplataforma para iOS y Android.",
    features: ["React Native", "Flutter", "Optimización de rendimiento"],
    color: "from-orange-500 to-yellow-500",
  },
  {
    icon: Rocket,
    title: "E-Commerce",
    description: "Tiendas online completas con pasarelas de pago integradas.",
    features: [
      "Shopify & WooCommerce",
      "Stripe & PayPal",
      "Gestión de inventario",
    ],
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: LineChart,
    title: "SEO & Analytics",
    description: "Optimización para motores de búsqueda y análisis de datos.",
    features: ["Google Analytics", "SEO On-page", "Performance optimization"],
    color: "from-red-500 to-pink-500",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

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
              Servicios
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Soluciones completas de desarrollo web adaptadas a tus necesidades
            específicas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="h-full bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all relative overflow-hidden">
                {/* Gradient background on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity`}
                ></div>

                <div className="relative">
                  {/* Icon */}
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.color} mb-6 shadow-lg`}
                  >
                    <service.icon className="text-white" size={32} />
                  </div>

                  <h3 className="text-2xl text-white mb-4">{service.title}</h3>
                  <p className="text-gray-400 mb-6">{service.description}</p>

                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-gray-300"
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`}
                        ></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
