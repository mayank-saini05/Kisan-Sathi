
"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LanguageToggle } from "./LanguageToggle"
import { 
  Home, 
  Sprout, 
  CloudSun, 
  TrendingUp, 
  BookOpen, 
  MessageSquare, 
  Menu, 
  X 
} from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const navItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Crops', path: '/crops', icon: Sprout },
  { name: 'Weather', path: '/weather', icon: CloudSun },
  { name: 'Mandi', path: '/mandi', icon: TrendingUp },
  { name: 'Schemes', path: '/schemes', icon: BookOpen },
  { name: 'AI Assistant', path: '/assistant', icon: MessageSquare },
]

export function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center transition-transform group-hover:scale-110">
            <Sprout className="text-primary-foreground w-6 h-6" />
          </div>
          <span className="text-xl font-bold font-headline text-primary tracking-tight">Kisan Saathi</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === item.path ? "text-primary border-b-2 border-primary" : "text-muted-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}
          <LanguageToggle />
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center gap-3">
          <LanguageToggle />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6 text-primary" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] p-0">
              <div className="flex flex-col h-full bg-background">
                <div className="p-6 border-b flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">Kisan Saathi</span>
                </div>
                <div className="flex-1 py-6">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-4 px-6 py-4 text-lg font-medium transition-colors hover:bg-primary/5",
                        pathname === item.path ? "text-primary bg-primary/10" : "text-muted-foreground"
                      )}
                    >
                      <item.icon className="w-5 h-5" />
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
