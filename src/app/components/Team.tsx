import { Code2, Palette, Server, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const teamMembers = [
  {
    name: "Ana García",
    role: "Frontend Developer",
    icon: Code2,
    color: "from-pink-500 to-rose-500",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    name: "Carlos Rodríguez",
    role: "Frontend Developer",
    icon: Sparkles,
    color: "from-purple-500 to-indigo-500",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    name: "Carlos Rodríguez",
    role: "Backend Developer",
    icon: Server,
    color: "from-blue-500 to-cyan-500",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    name: "Laura Martínez",
    role: "UX/UI Designer",
    icon: Palette,
    color: "from-orange-500 to-yellow-500",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
];

export function Team() {
  return (
    <section
      id="team"
      className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden"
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
            Conoce Nuestro{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              Equipo
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Un equipo multidisciplinario de profesionales apasionados por crear
            experiencias digitales que marcan la diferencia.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group h-full"
            >
              <div className="h-full bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/10 hover:border-white/20 transition-all flex flex-col">
                {/* Avatar with gradient border */}
                <div className="relative mb-6">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${member.color} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity`}
                  ></div>
                  <div
                    className={`relative bg-gradient-to-br ${member.color} p-1 rounded-2xl`}
                  >
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full aspect-square object-cover rounded-xl"
                    />
                  </div>

                  {/* Icon badge */}
                  <div
                    className={`absolute -bottom-4 -right-4 bg-gradient-to-br ${member.color} p-3 rounded-xl shadow-lg`}
                  >
                    <member.icon className="text-white" size={24} />
                  </div>
                </div>

                <div className="text-center mt-auto">
                  <h3 className="text-xl text-white mb-2">{member.name}</h3>
                  <p className="text-gray-400">{member.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
