"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, BookOpen, Clock, CheckCircle2, ExternalLink, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface StudyPlanModalProps {
  isOpen: boolean
  onClose: () => void
}

const studyModules = [
  {
    title: "Fundamentos de IA Generativa",
    duration: "4 semanas",
    progress: 0,
    resources: [
      { name: "Curso: ChatGPT e Prompt Engineering", type: "Online", link: "#" },
      { name: "Livro: 'The Age of AI'", type: "Leitura", link: "#" },
      { name: "Projeto Prático: Chatbot com OpenAI", type: "Hands-on", link: "#" },
    ],
  },
  {
    title: "Análise de Dados com Python",
    duration: "6 semanas",
    progress: 0,
    resources: [
      { name: "Curso: Data Science com Pandas", type: "Online", link: "#" },
      { name: "Certificação: Google Data Analytics", type: "Certificação", link: "#" },
      { name: "Projeto: Dashboard de Analytics", type: "Hands-on", link: "#" },
    ],
  },
  {
    title: "Machine Learning Aplicado",
    duration: "8 semanas",
    progress: 0,
    resources: [
      { name: "Curso: ML com Scikit-learn", type: "Online", link: "#" },
      { name: "Kaggle Competitions", type: "Prática", link: "#" },
      { name: "Projeto: Modelo de Previsão", type: "Hands-on", link: "#" },
    ],
  },
]

export function StudyPlanModal({ isOpen, onClose }: StudyPlanModalProps) {
  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-xl shadow-2xl"
        >
          {/* Header */}
          <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between z-10">
            <div>
              <h2 className="text-2xl font-bold text-gradient mb-2">
                Seu Plano de Estudo Personalizado
              </h2>
              <p className="text-sm text-muted-foreground">
                Baseado na análise da IA, este plano foi criado especialmente para você
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Overview Card */}
            <Card className="border-neon-purple/30 bg-gradient-to-br from-neon-purple/10 to-neon-cyan/10">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-neon-purple/20 border border-neon-purple/50">
                    <Trophy className="w-8 h-8 text-neon-purple" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">Objetivo Final</h3>
                    <p className="text-sm text-muted-foreground">
                      Dominar IA Generativa e Análise de Dados em 18 semanas
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-neon-cyan">18</div>
                    <div className="text-xs text-muted-foreground">semanas</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Modules */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold mb-4">Módulos de Aprendizado</h3>
              {studyModules.map((module, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-border hover:border-neon-purple/50 transition-colors">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-full bg-neon-purple/20 border border-neon-purple/50 flex items-center justify-center text-sm font-bold text-neon-purple">
                              {index + 1}
                            </div>
                            <CardTitle className="text-lg">{module.title}</CardTitle>
                          </div>
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Clock className="w-4 h-4" />
                              {module.duration}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <BookOpen className="w-4 h-4" />
                              {module.resources.length} recursos
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {module.resources.map((resource, resIndex) => (
                          <motion.div
                            key={resIndex}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: (index * 0.1) + (resIndex * 0.05) }}
                            className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors group"
                          >
                            <div className="flex items-center gap-3 flex-1">
                              <CheckCircle2 className="w-5 h-5 text-muted-foreground group-hover:text-neon-cyan transition-colors" />
                              <div className="flex-1">
                                <p className="text-sm font-medium">{resource.name}</p>
                                <p className="text-xs text-muted-foreground">{resource.type}</p>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </Button>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4 border-t border-border">
              <Button variant="outline" onClick={onClose} className="flex-1">
                Fechar
              </Button>
              <Button variant="neon" className="flex-1 group">
                Salvar Plano
                <Trophy className="ml-2 h-4 w-4 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

