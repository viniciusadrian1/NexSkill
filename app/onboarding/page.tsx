"use client"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"
import { User, Upload, FileText, Check, Loader2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Navbar } from "@/components/navbar"
import { Card, CardContent } from "@/components/ui/card"

type Step = 1 | 2 | 3

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>(1)
  const [formData, setFormData] = useState({
    name: "",
    position: "",
  })
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingStep, setProcessingStep] = useState(0)

  const processingSteps = [
    "Extraindo Skills...",
    "Comparando com Mercado...",
    "Gerando Plano de Carreira...",
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleNext = () => {
    if (step === 1) {
      if (formData.name && formData.position) {
        setStep(2)
      }
    } else if (step === 2) {
      if (uploadedFile) {
        setStep(3)
        startProcessing()
      }
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as Step)
    }
  }

  const startProcessing = () => {
    setIsProcessing(true)
    setProcessingStep(0)

    const interval = setInterval(() => {
      setProcessingStep((prev) => {
        if (prev < processingSteps.length - 1) {
          return prev + 1
        } else {
          clearInterval(interval)
          setTimeout(() => {
            // Salvar no localStorage e redirecionar
            localStorage.setItem("userName", formData.name)
            router.push("/dashboard")
          }, 1000)
          return prev
        }
      })
    }, 2000)
  }

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type === "application/pdf") {
      setUploadedFile(file)
    }
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type === "application/pdf") {
      setUploadedFile(file)
    }
  }

  const progressPercentage = ((step - 1) / 2) * 100

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex items-center justify-center min-h-screen pt-16 pb-8 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl"
        >
          <Card className="border-border/50 shadow-2xl">
            <CardContent className="p-8">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-muted-foreground">
                    Etapa {step} de 3
                  </span>
                  <span className="text-sm font-medium text-muted-foreground">
                    {Math.round(progressPercentage)}%
                  </span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-gradient-to-r from-neon-purple to-neon-cyan rounded-full"
                  />
                </div>
              </div>

              {/* Step Content */}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="text-center mb-8">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-purple/10 border border-neon-purple/50 mb-4">
                        <User className="w-8 h-8 text-neon-purple" />
                      </div>
                      <h2 className="text-2xl font-bold mb-2">Seu Perfil</h2>
                      <p className="text-muted-foreground">
                        Comece nos contando um pouco sobre você
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="name" className="text-foreground">
                          Nome Completo
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="Ex: João Silva"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label htmlFor="position" className="text-foreground">
                          Cargo Atual
                        </Label>
                        <Input
                          id="position"
                          type="text"
                          placeholder="Ex: Desenvolvedor Full Stack"
                          value={formData.position}
                          onChange={(e) =>
                            handleInputChange("position", e.target.value)
                          }
                          className="mt-2"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <Button
                        onClick={handleNext}
                        variant="neon"
                        disabled={!formData.name || !formData.position}
                        className="group"
                      >
                        Continuar
                        <Sparkles className="ml-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="text-center mb-8">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-cyan/10 border border-neon-cyan/50 mb-4">
                        <Upload className="w-8 h-8 text-neon-cyan" />
                      </div>
                      <h2 className="text-2xl font-bold mb-2">Envie seu Currículo</h2>
                      <p className="text-muted-foreground">
                        Faça upload do seu CV em PDF para análise
                      </p>
                    </div>

                    <div
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                        uploadedFile
                          ? "border-neon-purple/50 bg-neon-purple/5"
                          : "border-border hover:border-neon-cyan/50 hover:bg-accent/5"
                      }`}
                    >
                      {uploadedFile ? (
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="space-y-4"
                        >
                          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-purple/10 border border-neon-purple/50">
                            <Check className="w-8 h-8 text-neon-purple" />
                          </div>
                          <div>
                            <FileText className="w-12 h-12 text-neon-purple mx-auto mb-2" />
                            <p className="font-medium text-foreground">
                              {uploadedFile.name}
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                              {(uploadedFile.size / 1024).toFixed(2)} KB
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setUploadedFile(null)}
                          >
                            Remover arquivo
                          </Button>
                        </motion.div>
                      ) : (
                        <div className="space-y-4">
                          <Upload className="w-12 h-12 text-muted-foreground mx-auto" />
                          <div>
                            <Label
                              htmlFor="file-upload"
                              className="cursor-pointer text-neon-cyan hover:text-neon-purple transition-colors"
                            >
                              Clique para fazer upload
                            </Label>
                            <Input
                              id="file-upload"
                              type="file"
                              accept=".pdf"
                              onChange={handleFileInput}
                              className="hidden"
                            />
                            <p className="text-sm text-muted-foreground mt-2">
                              ou arraste e solte aqui
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Apenas arquivos PDF
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between pt-4">
                      <Button variant="outline" onClick={handleBack}>
                        Voltar
                      </Button>
                      <Button
                        onClick={handleNext}
                        variant="neon"
                        disabled={!uploadedFile}
                        className="group"
                      >
                        Analisar com IA
                        <Sparkles className="ml-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="text-center mb-8">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 border border-neon-purple/50 mb-4"
                      >
                        <Loader2 className="w-8 h-8 text-neon-purple" />
                      </motion.div>
                      <h2 className="text-2xl font-bold mb-2">
                        Processando sua Análise
                      </h2>
                      <p className="text-muted-foreground">
                        Nossa IA está analisando seu perfil...
                      </p>
                    </div>

                    <div className="space-y-4">
                      {processingSteps.map((text, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{
                            opacity: processingStep >= index ? 1 : 0.5,
                            x: 0,
                          }}
                          className={`flex items-center space-x-3 p-4 rounded-lg border ${
                            processingStep >= index
                              ? "border-neon-purple/50 bg-neon-purple/10"
                              : "border-border bg-secondary/30"
                          }`}
                        >
                          {processingStep > index ? (
                            <Check className="w-5 h-5 text-neon-cyan" />
                          ) : processingStep === index ? (
                            <Loader2 className="w-5 h-5 text-neon-purple animate-spin" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-muted-foreground" />
                          )}
                          <span
                            className={
                              processingStep >= index
                                ? "text-foreground font-medium"
                                : "text-muted-foreground"
                            }
                          >
                            {text}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

