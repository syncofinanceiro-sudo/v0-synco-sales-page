"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Maria Silva",
    role: "Empreendedora",
    content:
      "O SYNCO mudou completamente minha relação com dinheiro. Economizei mais de R$ 2.000 no primeiro mês apenas seguindo os insights da IA!",
    rating: 5,
    avatar: "/professional-woman.png",
  },
  {
    name: "João Santos",
    role: "Desenvolvedor",
    content:
      "Finalmente um app financeiro que entende minhas necessidades. O chatbot é incrível e responde tudo que preciso saber sobre meus gastos.",
    rating: 5,
    avatar: "/man-developer.png",
  },
  {
    name: "Ana Costa",
    role: "Designer",
    content:
      "A interface é linda e super fácil de usar. Consigo ver exatamente para onde meu dinheiro está indo e planejar melhor meu futuro.",
    rating: 5,
    avatar: "/woman-designer.png",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 sm:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance"
          >
            O que nossos usuários dizem
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-muted-foreground text-pretty"
          >
            Milhares de pessoas já transformaram suas finanças com o SYNCO
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 h-full hover:border-primary/50 transition-all duration-300">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">{testimonial.content}</p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
