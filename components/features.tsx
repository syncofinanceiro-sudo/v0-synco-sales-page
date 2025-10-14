"use client"

import { motion } from "framer-motion"
import { Brain, ScanLine, MessageSquare, Target, Bell, FileText } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Análise Inteligente",
    description:
      "IA analisa seus gastos automaticamente e identifica padrões de consumo para ajudar você a economizar.",
    color: "text-primary",
  },
  {
    icon: ScanLine,
    title: "OCR Automático",
    description: "Escaneie notas fiscais e extratos. A IA identifica e categoriza despesas automaticamente.",
    color: "text-secondary",
  },
  {
    icon: MessageSquare,
    title: "Chatbot Financeiro",
    description: "Converse com a IA sobre suas finanças. Pergunte quanto gastou, peça recomendações e crie metas.",
    color: "text-accent",
  },
  {
    icon: Target,
    title: "Metas Inteligentes",
    description: "Sistema avançado de metas que aprende com você e sugere objetivos realistas baseados no seu perfil.",
    color: "text-chart-4",
  },
  {
    icon: Bell,
    title: "Alertas Dinâmicos",
    description: "Receba notificações personalizadas sobre gastos, metas e oportunidades de economia.",
    color: "text-chart-5",
  },
  {
    icon: FileText,
    title: "Relatórios Completos",
    description: "Exporte relatórios detalhados em PDF/Excel com insights da IA e envio automático por e-mail.",
    color: "text-primary",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance"
          >
            Recursos que fazem a diferença
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-muted-foreground text-pretty"
          >
            Tecnologia de ponta para transformar sua relação com o dinheiro
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                <div
                  className={`w-12 h-12 rounded-xl bg-card flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
