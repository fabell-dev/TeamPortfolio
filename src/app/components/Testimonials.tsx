import { Star, Quote } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const testimonials = [
  {
    name: "María González",
    role: "CEO, TechStart",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    rating: 5,
    text: "Increíble equipo de desarrollo. Transformaron nuestra idea en una plataforma excepcional que superó todas nuestras expectativas. Su atención al detalle es impresionante.",
    color: "from-pink-500 to-rose-500",
  },
  {
    name: "Roberto Sánchez",
    role: "Fundador, EcoShop",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    rating: 5,
    text: "Nuestra tienda online creció un 300% en ventas después del rediseño. El equipo no solo entrega código de calidad, sino soluciones de negocio reales.",
    color: "from-purple-500 to-indigo-500",
  },
  {
    name: "Andrea López",
    role: "Directora, CreativeHub",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    rating: 5,
    text: "Profesionalismo absoluto. Entregaron en tiempo y forma, con una comunicación fluida durante todo el proyecto. Sin duda los recomendaría.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Luis Morales",
    role: "CTO, FinanceApp",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
    rating: 5,
    text: "La mejor inversión que hemos hecho. Su experiencia en desarrollo backend nos permitió escalar nuestra aplicación de forma segura y eficiente.",
    color: "from-orange-500 to-yellow-500",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 via-purple-500/5 to-orange-500/5"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl text-white mb-6">
            Clientes{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500">
              Satisfechos
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            La confianza de nuestros clientes es nuestro mayor logro. Lee lo que
            dicen sobre trabajar con nosotros.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="h-full bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all relative overflow-hidden">
                {/* Quote icon */}
                <div
                  className={`absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity`}
                >
                  <Quote size={80} className="text-white" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Testimonial text */}
                <p className="text-gray-300 mb-8 text-lg leading-relaxed relative z-10">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div
                    className={`relative p-0.5 rounded-full bg-gradient-to-br ${testimonial.color}`}
                  >
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-white">{testimonial.name}</div>
                    <div className="text-gray-400 text-sm">
                      {testimonial.role}
                    </div>
                  </div>
                </div>

                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-0 group-hover:opacity-5 transition-opacity`}
                ></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
