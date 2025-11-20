"use client"

import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"
import Link from "next/link"

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Sparkles className="h-6 w-6 text-neon-purple" />
          <span className="font-bold text-xl text-gradient">NexSkill AI</span>
        </Link>
        <div className="flex items-center space-x-4">
          <Link href="#features">
            <Button variant="ghost" size="sm">Recursos</Button>
          </Link>
          <Link href="#demo">
            <Button variant="ghost" size="sm">Demo</Button>
          </Link>
          <Link href="/onboarding">
            <Button variant="neon" size="sm">Começar Agora</Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}

