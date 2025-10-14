"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Check, Sparkles } from "lucide-react"

const plans = [
  {
    name: "Mensal",
    price: "R$ 24,90",
    period: "/mês",
    description: "Perfeito para começar",
    highlight: "Primeiro mês por R$ 9,90",
    link: "https://pay.kiwify.com.br/qJbcVcb",
    features: [
      "Análise automática de gastos",
      "Chatbot financeiro com IA",
      "OCR para notas fiscais",
      "Metas inteligentes",
      "Alertas personalizados",
      "Relatórios em PDF/Excel",
      "Integração bancária",
      "Suporte prioritário",
    ],
  },
  {
    name: "Anual",
    price: "R$ 224,90",
    period: "/ano",
    description: "Melhor custo-benefício",
    highlight: "Economize R$ 74,00",
    link: "https://pay.kiwify.com.br/p6nmi6h",
    popular: true,
    features: [
      "Análise automática de gastos",
      "Chatbot financeiro com IA",
      "OCR para notas fiscais",
      "Metas inteligentes",
      "Alertas personalizados",
      "Relatórios em PDF/Excel",
      "Integração bancária",
      "Suporte prioritário",
      "2 meses grátis",
    ],
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance"
          >
            Escolha seu plano
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-muted-foreground text-pretty"
          >
            Comece a economizar hoje mesmo com nossos planos acessíveis
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Sparkles className="w-4 h-4" />
                    Mais Popular
                  </div>
                </div>
              )}
              <div
                className={`bg-card/50 backdrop-blur-sm border rounded-3xl p-8 h-full ${
                  plan.popular ? "border-primary shadow-lg shadow-primary/20" : "border-border"
                }`}
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1 mb-2">
                    <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                    {plan.highlight}
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  size="lg"
                  className={`w-full rounded-xl text-base py-6 ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-card text-foreground border-2 border-primary hover:bg-primary hover:text-primary-foreground"
                  }`}
                >
                  <a href={plan.link} target="_blank" rel="noopener noreferrer">
                    Assinar Agora
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            Todos os planos incluem 7 dias de garantia. Não gostou? Devolvemos seu dinheiro.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
