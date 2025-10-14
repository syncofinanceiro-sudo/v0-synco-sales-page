"use client"

import { motion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Como funciona a integração bancária?",
    answer:
      "Utilizamos APIs seguras e criptografadas para conectar suas contas bancárias. Você também pode adicionar transações manualmente ou via OCR escaneando notas fiscais e extratos.",
  },
  {
    question: "Meus dados estão seguros?",
    answer:
      "Sim! Utilizamos criptografia de ponta a ponta e seguimos os mais rigorosos padrões de segurança. Seus dados bancários nunca são armazenados em nossos servidores, apenas as transações já processadas.",
  },
  {
    question: "Posso cancelar a qualquer momento?",
    answer:
      "Sim, você pode cancelar sua assinatura a qualquer momento sem multas ou taxas adicionais. Seu acesso continuará até o final do período pago.",
  },
  {
    question: "O que é o chatbot financeiro?",
    answer:
      'É uma IA conversacional que responde perguntas sobre suas finanças, como "Quanto gastei em delivery este mês?" ou "Posso comprar um carro novo?". Ela também sugere investimentos e cria metas automaticamente.',
  },
  {
    question: "Funciona em dispositivos móveis?",
    answer:
      "Sim! O SYNCO é totalmente responsivo e funciona perfeitamente em smartphones, tablets e computadores. Também temos apps nativos para iOS e Android.",
  },
  {
    question: "Como funciona o período de teste?",
    answer:
      "Você pode testar o SYNCO por apenas R$ 9,90 no primeiro mês. Após esse período, o plano continua por R$ 24,90/mês ou você pode optar pelo plano anual com desconto.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 sm:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance"
            >
              Perguntas frequentes
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-muted-foreground text-pretty"
            >
              Tire suas dúvidas sobre o SYNCO
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card/50 backdrop-blur-sm border border-border rounded-xl px-6 data-[state=open]:border-primary/50"
                >
                  <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
