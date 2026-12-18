"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail, Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

// Theme Toggle Component
function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  )
}

export default function PortfolioPage() {
  // Default values for portfolio content
  const defaultAboutMeTitle = "Hi, I'm [Your Full Name]"
  const defaultAboutMeDescription =
    "I'm a creator who loves leaving a mark on the digital world. In every project I try to reflect not only my technical skills but also my soul and my story. I'm passionate about creating spaces that leave an emotional mark, where people find a sincere answer to the question 'who am I?'."
  const defaultProject1Title = "Project Name 1"
  const defaultProject1Description = "This project was about [short description] and left me with [emotional impression]."
  const defaultProject1Details =
    "The detailed description of this project goes here. Along with the technologies used, the challenges you faced and how you solved them, you can also add how the project made you feel and what you learned from it."

  const [aboutMeTitle, setAboutMeTitle] = useState(defaultAboutMeTitle)
  const [aboutMeDescription, setAboutMeDescription] = useState(defaultAboutMeDescription)
  const [project1Title, setProject1Title] = useState(defaultProject1Title)
  const [project1Description, setProject1Description] = useState(defaultProject1Description)
  const [project1Details, setProject1Details] = useState(defaultProject1Details)
  // Modal state
  const [showDetailsModal, setShowDetailsModal] = useState(false)

  // Load data from localStorage on component mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedData = localStorage.getItem("portfolioData")
      if (savedData) {
        try {
          const parsedData = JSON.parse(savedData)
          setAboutMeTitle(parsedData.aboutMeTitle || defaultAboutMeTitle)
          setAboutMeDescription(parsedData.aboutMeDescription || defaultAboutMeDescription)
          setProject1Title(parsedData.project1Title || defaultProject1Title)
          setProject1Description(parsedData.project1Description || defaultProject1Description)
          setProject1Details(parsedData.project1Details || defaultProject1Details)
        } catch (error) {
          console.error("Failed to parse localStorage data in app/page.tsx:", error)
          // Optionally clear corrupted data
          localStorage.removeItem("portfolioData")
        }
      }
    }
  }, []) // Empty dependency array means this runs once on mount

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center p-4 sm:p-8">
      <header className="w-full max-w-4xl flex justify-end py-4">
        <ThemeToggle />
      </header>

      <main className="w-full max-w-4xl space-y-12 py-8">
        {/* About section */}
        <section id="about" className="flex flex-col items-center text-center space-y-6">
          <Avatar className="h-32 w-32 border-4 border-primary shadow-lg">
            <AvatarImage src="/placeholder.svg?height=128&width=128" alt="Profile Picture" />
            <AvatarFallback className="text-5xl font-bold">PB</AvatarFallback>
          </Avatar>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Merhaba, ben <span className="text-primary">{aboutMeTitle.replace("Merhaba, ben ", "")}</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl text-muted-foreground leading-relaxed">{aboutMeDescription}</p>
          <div className="flex space-x-4">
            <Button variant="outline" size="icon" asChild>
              <a href="#" aria-label="GitHub Profilim">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild>
              <a href="#" aria-label="LinkedIn Profilim">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild>
              <a href="#" aria-label="Send Email">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </section>

        {/* Projects section */}
        <section id="projects" className="space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center">My Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="flex flex-col h-full">
              <CardHeader>
                <CardTitle>{project1Title}</CardTitle>
                <CardDescription>{project1Description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{project1Details}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full bg-transparent" onClick={() => setShowDetailsModal(true)}>
                  View Details
                </Button>
              </CardFooter>
            </Card>
            {/* Other project cards can be added here and loaded from localStorage the same way */}
          </div>
          {/* Modal */}
          {showDetailsModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 max-w-lg w-full relative">
                <h3 className="text-2xl font-bold mb-4">{project1Title} Details</h3>
                <p className="mb-6 text-muted-foreground">{project1Details}</p>
                <Button variant="outline" className="absolute top-4 right-4" size="icon" onClick={() => setShowDetailsModal(false)}>
                  ✕
                </Button>
                <Button className="w-full mt-4" onClick={() => setShowDetailsModal(false)}>
                  Kapat
                </Button>
              </div>
            </div>
          )}
        </section>

        {/* Skills section */}
        <section id="skills" className="space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center">My Skills</h2>
          <Card>
            <CardContent className="pt-6 flex flex-wrap justify-center gap-3">
              <Badge variant="secondary" className="px-4 py-2 text-base">
                Web Design
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-base">
                User Experience (UX)
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-base">
                Graphic Design
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-base">
                Content Creation
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-base">
                Storytelling
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-base">
                Problem Solving
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-base">
                Communication
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-base">
                Adaptasyon
              </Badge>
            </CardContent>
          </Card>
        </section>

        {/* Contact section */}
        <section id="contact" className="space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center">Contact</h2>
          <Card className="w-full max-w-lg mx-auto">
            <CardHeader className="text-center">
              <CardTitle>Get in Touch</CardTitle>
              <CardDescription>Don't hesitate to reach out to talk about your ideas or projects.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input id="name" placeholder="Your full name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Your Message</Label>
                <Textarea id="message" placeholder="Write your message here..." className="min-h-[120px]" />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Send Message</Button>
            </CardFooter>
          </Card>
        </section>
      </main>

      <footer className="w-full max-w-4xl text-center py-8 text-muted-foreground text-sm">
        © {new Date().getFullYear()} [Your Full Name]. All rights reserved.
      </footer>
    </div>
  )
}
