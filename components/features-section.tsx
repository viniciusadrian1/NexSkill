"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Target, Shield } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI Career Coach",
    description: "Seu mentor virtual 24/7 que analisa seu perfil (GitHub, LinkedIn, PDF) e identifica lacunas de conhecimento em tempo real.",
    color: "from-neon-purple to-purple-600",
  },
  {
    icon: Target,
    title: "Skill Matcher",
    description: "Conexão baseada em dados reais, não em keywords. Empresas encontram talentos pela compatibilidade de skills verificadas.",
    color: "from-neon-cyan to-cyan-600",
  },
  {
    icon: Shield,
    title: "Future-Proof Badge",
    description: "Certificações validadas em Blockchain. Gamificação do aprendizado com badges que preveem empregos em alta em 5 anos.",
    color: "from-neon-purple to-neon-cyan",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Recursos <span className="text-gradient">Poderosos</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tecnologia de ponta para transformar sua carreira e o futuro do trabalho
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="h-full border-border/50 hover:border-neon-purple/50 transition-colors group">
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base mt-2">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

