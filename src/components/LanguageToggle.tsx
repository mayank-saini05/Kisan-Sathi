
"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Languages } from "lucide-react"

export function LanguageToggle() {
  const [lang, setLang] = React.useState<'EN' | 'HI'>('EN')

  const toggle = () => {
    setLang(prev => prev === 'EN' ? 'HI' : 'EN')
    // In a real app, this would trigger a context/i18n change
    console.log(`Language changed to ${lang === 'EN' ? 'Hindi' : 'English'}`)
  }

  return (
    <Button variant="outline" size="sm" onClick={toggle} className="gap-2 border-primary/20 hover:bg-primary/10">
      <Languages className="w-4 h-4 text-primary" />
      <span className="font-medium text-primary">
        {lang === 'EN' ? 'हिन्दी' : 'English'}
      </span>
    </Button>
  )
}
