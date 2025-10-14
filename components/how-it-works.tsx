"use client"

import { motion } from "framer-motion"
import { Upload, Zap, TrendingUp, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: Upload,
    title: "Conecte suas contas",
    description: "Integre suas contas bancárias de forma segura ou adicione transações manualmente.",
    step: "01",
  },
  {
    icon: Zap,
    title: "IA analisa tudo",
    description: "Nossa inteligência artificial categoriza e analisa seus gastos automaticamente.",
    step: "02",
  },
  {
    icon: TrendingUp,
    title: "Receba insights",
    description: "Obtenha recomendações personalizadas e descubra oportunidades de economia.",
    step: "03",
  },
  {
    icon: CheckCircle,
    title: "Alcance suas metas",
    description: "Acompanhe seu progresso e conquiste seus objetivos financeiros com facilidade.",
    step: "04",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance"
          >
            Como funciona?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-muted-foreground text-pretty"
          >
            Quatro passos simples para transformar suas finanças
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection line for desktop */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent opacity-20" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <div className="text-center">
                <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-card border-2 border-primary/50 mb-6 z-10">
                  <step.icon className="w-8 h-8 text-primary" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
