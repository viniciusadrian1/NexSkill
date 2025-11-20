"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Scan, TrendingUp, CheckCircle2 } from "lucide-react"
import { useEffect, useState } from "react"

const skills = [
  { name: "TypeScript", level: 85, color: "bg-neon-cyan" },
  { name: "React", level: 90, color: "bg-neon-purple" },
  { name: "Next.js", level: 75, color: "bg-neon-cyan" },
  { name: "Node.js", level: 70, color: "bg-neon-purple" },
  { name: "AI/ML", level: 45, color: "bg-neon-cyan" },
]

export function DemoSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="demo" className="py-24 relative bg-muted/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Veja a <span className="text-gradient">IA em Ação</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Simulação interativa de como nossa IA analisa e mapeia suas habilidades
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="border-border/50">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-4">
                  <Scan className="h-6 w-6 text-neon-purple animate-pulse" />
                  <CardTitle>Análise de Skills em Tempo Real</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isVisible ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                        className={`h-full ${skill.color} rounded-full relative`}
                      >
                        <motion.div
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute inset-0 bg-white/30"
                        />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Card className="border-border/50">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-6 w-6 text-neon-cyan" />
                  <CardTitle>Recomendações de Carreira</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    "Focar em Machine Learning para aumentar compatibilidade em 35%",
                    "Certificação em Cloud Architecture recomendada",
                    "Soft Skills: Liderança e Comunicação identificadas como fortes",
                  ].map((rec, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                      className="flex items-start space-x-3"
                    >
                      <CheckCircle2 className="h-5 w-5 text-neon-cyan mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{rec}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-gradient-to-br from-neon-purple/10 to-neon-cyan/10">
              <CardContent className="pt-6">
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-gradient">92%</div>
                  <p className="text-sm text-muted-foreground">
                    Compatibilidade com vagas do futuro
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

