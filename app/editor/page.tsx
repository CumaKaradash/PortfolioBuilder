"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

export default function AdminEditorPage() {
  const { toast } = useToast()
  const router = useRouter()

  // State for About Me section
  const [aboutMeTitle, setAboutMeTitle] = useState("Hi, I'm [Your Full Name]")
  const [aboutMeDescription, setAboutMeDescription] = useState(
    "I'm a creator who loves leaving a mark on the digital world. In every project I try to reflect not only my technical skills but also my soul and my story. I'm passionate about creating spaces that leave an emotional mark, where people find a sincere answer to the question 'who am I?'.",
  )

  // State for a sample Project
  const [project1Title, setProject1Title] = useState("Project Name 1")
  const [project1Description, setProject1Description] = useState(
    "This project was about [short description] and left me with [emotional impression].",
  )
  const [project1Details, setProject1Details] = useState(
    "The detailed description of this project goes here. Along with the technologies used, the challenges you faced and how you solved them, you can also add how the project made you feel and what you learned from it.",
  )

  // Load data from localStorage on component mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedData = localStorage.getItem("portfolioData")
      if (savedData) {
        try {
          const parsedData = JSON.parse(savedData)
          setAboutMeTitle(parsedData.aboutMeTitle || aboutMeTitle)
          setAboutMeDescription(parsedData.aboutMeDescription || aboutMeDescription)
          setProject1Title(parsedData.project1Title || project1Title)
          setProject1Description(parsedData.project1Description || project1Description)
          setProject1Details(parsedData.project1Details || project1Details)
        } catch (error) {
          console.error("Failed to parse localStorage data:", error)
          localStorage.removeItem("portfolioData")
        }
      }
    }
  }, [])

  const handleSave = () => {
    const dataToSave = {
      aboutMeTitle,
      aboutMeDescription,
      project1Title,
      project1Description,
      project1Details,
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("portfolioData", JSON.stringify(dataToSave))
    }

    toast({
      title: "Changes Saved",
      description: "Your changes were saved to your browser's local storage.",
    })

    // Force a refresh of the current route to pick up new localStorage data
    router.refresh() // This will cause app/page.tsx to re-render and read the new localStorage values [^1]
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center p-4 sm:p-8">
      <main className="w-full max-w-4xl space-y-12 py-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-center">
          Content Editing Panel <span className="text-muted-foreground">(editor)</span>
        </h1>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto">
          This page lets you edit the content of your portfolio. Changes are saved to your browser's local storage
          and persist when the page is reloaded. The home page updates when you save.
        </p>

        {/* Edit the About section */}
        <Card>
          <CardHeader>
            <CardTitle>Edit the About Section</CardTitle>
            <CardDescription>Update your profile title and description.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="aboutMeTitle">Title</Label>
              <Input
                id="aboutMeTitle"
                value={aboutMeTitle}
                onChange={(e) => setAboutMeTitle(e.target.value)}
                placeholder="Hi, I'm [Your Full Name]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="aboutMeDescription">Description</Label>
              <Textarea
                id="aboutMeDescription"
                value={aboutMeDescription}
                onChange={(e) => setAboutMeDescription(e.target.value)}
                placeholder="Describe yourself in your own words..."
                className="min-h-[120px]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Edit the Projects section (sample project 1) */}
        <Card>
          <CardHeader>
            <CardTitle>Edit Project 1</CardTitle>
            <CardDescription>Update the details of your first project.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="project1Title">Project Title</Label>
              <Input
                id="project1Title"
                value={project1Title}
                onChange={(e) => setProject1Title(e.target.value)}
                placeholder="Project Name 1"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project1Description">Short Description</Label>
              <Textarea
                id="project1Description"
                value={project1Description}
                onChange={(e) => setProject1Description(e.target.value)}
                placeholder="A short summary of the project and its emotional impression..."
                className="min-h-[80px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project1Details">Detailed Description</Label>
              <Textarea
                id="project1Details"
                value={project1Details}
                onChange={(e) => setProject1Details(e.target.value)}
                placeholder="All the details of the project..."
                className="min-h-[160px]"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-center gap-4">
          <Button onClick={handleSave} className="w-full max-w-xs">
            Save Changes
          </Button>
          <Button onClick={() => router.push("/")} variant="outline" className="w-full max-w-xs">
            Back to Home
          </Button>
        </div>
      </main>

      <footer className="w-full max-w-4xl text-center py-8 text-muted-foreground text-sm">
        © {new Date().getFullYear()} [Your Full Name]. All rights reserved.
      </footer>
    </div>
  )
}
