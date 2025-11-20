"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2, Target, TrendingUp, Brain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { StudyPlanModal } from "@/components/study-plan-modal"
import { JobsModal } from "@/components/jobs-modal"
import Link from "next/link"

export default function DashboardPage() {
  const [userName, setUserName] = useState<string>("")
  const [isStudyPlanOpen, setIsStudyPlanOpen] = useState(false)
  const [isJobsModalOpen, setIsJobsModalOpen] = useState(false)

  useEffect(() => {
    const name = localStorage.getItem("userName") || ""
    setUserName(name)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="p-8 pt-24">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-end"
        >
          <div>
            <h1 className="text-3xl font-bold text-gradient">
              {userName ? (
                <>Olá, {userName}! Sua Análise está Pronta</>
              ) : (
                <>Análise de Perfil Concluída</>
              )}
            </h1>
            <p className="text-muted-foreground mt-2">
              A IA do NexSkill identificou suas competências e oportunidades.
            </p>
          </div>
          <div className="bg-neon-purple/10 border border-neon-purple/50 px-4 py-2 rounded-full flex items-center gap-2">
            <Brain className="w-4 h-4 text-neon-purple" />
            <span className="text-neon-purple font-mono text-sm">Match Score: 87%</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Skills Atuais */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle2 className="w-5 h-5 text-neon-cyan" />
              <h3 className="font-semibold">Seus Pontos Fortes</h3>
            </div>
            <div className="space-y-4">
              {[
                { name: "Pensamento Crítico", val: "92%" }, 
                { name: "Resolução de Problemas", val: "88%" }, 
                { name: "Adaptabilidade", val: "85%" }
              ].map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{skill.name}</span>
                    <span className="text-muted-foreground">{skill.val}</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: skill.val }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      className="h-full bg-gradient-to-r from-neon-cyan to-cyan-600 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: O Gap */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-neon-purple/30 rounded-xl p-6 shadow-lg relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Target className="w-24 h-24 text-neon-purple" />
            </div>
            <div className="flex items-center gap-2 mb-6">
              <Target className="w-5 h-5 text-neon-purple" />
              <h3 className="font-semibold">Skills Necessárias (2025)</h3>
            </div>
            <div className="space-y-4">
              <div className="p-3 bg-neon-purple/10 border border-neon-purple/20 rounded-lg">
                <p className="font-medium text-neon-purple/90">IA Generativa Aplicada</p>
                <p className="text-xs text-neon-purple/70 mt-1">Alta demanda no seu setor</p>
              </div>
              <div className="p-3 bg-neon-purple/10 border border-neon-purple/20 rounded-lg">
                <p className="font-medium text-neon-purple/90">Análise de Dados</p>
                <p className="text-xs text-neon-purple/70 mt-1">Essencial para tomada de decisão</p>
              </div>
              <Button 
                variant="neon" 
                className="w-full mt-4 group"
                onClick={() => setIsStudyPlanOpen(true)}
              >
                Gerar Plano de Estudo
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>

          {/* Card 3: Vagas */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-neon-cyan" />
              <h3 className="font-semibold">Vagas Compatíveis</h3>
            </div>
            <div className="space-y-4">
              {[
                { role: "Gestor de Inovação", comp: "TechCorp", match: "95%" }, 
                { role: "Líder de Transformação Digital", comp: "FutureBank", match: "89%" }
              ].map((job, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors cursor-pointer group"
                >
                  <div>
                    <p className="font-medium text-sm">{job.role}</p>
                    <p className="text-xs text-muted-foreground">{job.comp}</p>
                  </div>
                  <span className="text-xs font-bold text-neon-cyan group-hover:scale-110 transition-transform">
                    {job.match}
                  </span>
                </motion.div>
              ))}
              <Button 
                variant="outline" 
                className="w-full mt-2 group"
                onClick={() => setIsJobsModalOpen(true)}
              >
                Ver todas as vagas
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center mt-12"
        >
          <Link 
            href="/" 
            className="text-muted-foreground hover:text-foreground transition-colors text-sm flex items-center gap-2 group"
          >
            <ArrowRight className="h-4 w-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
            Voltar para a Home
          </Link>
        </motion.div>
      </div>
      </div>
      
      {/* Study Plan Modal */}
      <StudyPlanModal 
        isOpen={isStudyPlanOpen} 
        onClose={() => setIsStudyPlanOpen(false)} 
      />
      
      {/* Jobs Modal */}
      <JobsModal 
        isOpen={isJobsModalOpen} 
        onClose={() => setIsJobsModalOpen(false)} 
      />
    </div>
  )
}

