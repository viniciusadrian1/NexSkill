"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, MapPin, DollarSign, Briefcase, ExternalLink, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface JobsModalProps {
  isOpen: boolean
  onClose: () => void
}

const allJobs = [
  {
    role: "Gestor de Inovação",
    company: "TechCorp",
    match: "95%",
    location: "São Paulo, SP - Remoto",
    salary: "R$ 15.000 - R$ 22.000",
    type: "CLT",
    description: "Liderar projetos de inovação usando IA e análise de dados para transformação digital.",
    skills: ["IA Generativa", "Liderança", "Análise de Dados", "Estratégia"],
  },
  {
    role: "Líder de Transformação Digital",
    company: "FutureBank",
    match: "89%",
    location: "Rio de Janeiro, RJ - Híbrido",
    salary: "R$ 18.000 - R$ 25.000",
    type: "CLT",
    description: "Dirigir iniciativas de transformação digital com foco em tecnologias emergentes.",
    skills: ["Transformação Digital", "IA", "Gestão", "Fintech"],
  },
  {
    role: "Data Scientist Sênior",
    company: "DataFlow Analytics",
    match: "87%",
    location: "Belo Horizonte, MG - Remoto",
    salary: "R$ 12.000 - R$ 18.000",
    type: "PJ",
    description: "Desenvolver modelos de machine learning e análise preditiva para negócios.",
    skills: ["Python", "Machine Learning", "Análise de Dados", "SQL"],
  },
  {
    role: "Especialista em IA Generativa",
    company: "InnovateAI",
    match: "92%",
    location: "Curitiba, PR - Remoto",
    salary: "R$ 14.000 - R$ 20.000",
    type: "CLT",
    description: "Aplicar IA generativa em soluções empresariais e produtos inovadores.",
    skills: ["IA Generativa", "LLMs", "Prompt Engineering", "Python"],
  },
  {
    role: "Product Manager - AI Products",
    company: "TechStart",
    match: "85%",
    location: "Porto Alegre, RS - Híbrido",
    salary: "R$ 16.000 - R$ 23.000",
    type: "CLT",
    description: "Gerenciar produtos de IA desde a concepção até o lançamento no mercado.",
    skills: ["Product Management", "IA", "Estratégia", "Agile"],
  },
  {
    role: "Consultor em Transformação Digital",
    company: "Digital Solutions",
    match: "83%",
    location: "Brasília, DF - Remoto",
    salary: "R$ 13.000 - R$ 19.000",
    type: "PJ",
    description: "Consultoria estratégica em transformação digital e implementação de IA.",
    skills: ["Consultoria", "IA", "Estratégia", "Negócios"],
  },
]

export function JobsModal({ isOpen, onClose }: JobsModalProps) {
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
          className="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-xl shadow-2xl"
        >
          {/* Header */}
          <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between z-10">
            <div>
              <h2 className="text-2xl font-bold text-gradient mb-2 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-neon-cyan" />
                Vagas Compatíveis
              </h2>
              <p className="text-sm text-muted-foreground">
                {allJobs.length} oportunidades encontradas baseadas no seu perfil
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
          <div className="p-6 space-y-4">
            {allJobs.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="border-border hover:border-neon-cyan/50 transition-all hover:shadow-lg group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-4">
                        {/* Header */}
                        <div>
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-xl font-semibold mb-1 group-hover:text-neon-cyan transition-colors">
                                {job.role}
                              </h3>
                              <p className="text-neon-purple font-medium">{job.company}</p>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/50">
                              <span className="text-neon-cyan font-bold text-sm">{job.match}</span>
                              <span className="text-xs text-muted-foreground">match</span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mt-2">{job.description}</p>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{job.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <DollarSign className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{job.salary}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Briefcase className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{job.type}</span>
                          </div>
                        </div>

                        {/* Skills Tags */}
                        <div className="flex flex-wrap gap-2">
                          {job.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-2 py-1 text-xs rounded-md bg-neon-purple/10 border border-neon-purple/20 text-neon-purple/90"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="mt-4 pt-4 border-t border-border">
                      <Button
                        variant="neon"
                        className="w-full group/btn"
                      >
                        Candidatar-se
                        <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-card border-t border-border p-6 flex gap-4">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Fechar
            </Button>
            <Button variant="neon" className="flex-1 group">
              Salvar Busca
              <TrendingUp className="ml-2 h-4 w-4 group-hover:scale-110 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

