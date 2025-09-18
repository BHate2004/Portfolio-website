import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "Hospital Management System",
      description:
        "A comprehensive hospital management system built to streamline patient records, appointment scheduling, and medical staff coordination. Features patient registration, doctor scheduling, and medical history tracking.",
      image: "/hospital-management-dashboard.png",
      technologies: ["Python", "HTML", "CSS", "SQL", "Database Design"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Aviation Website",
      description:
        "A modern aviation website showcasing flight services, aircraft information, and booking capabilities. Designed with user experience in mind and responsive across all devices.",
      image: "/aviation-website-with-planes-and-booking-interface.jpg",
      technologies: ["HTML", "CSS", "Figma", "Web Design", "Responsive Design"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "AI Chatbot",
      description:
        "An intelligent chatbot system designed to handle customer inquiries and provide automated responses. Built with natural language processing capabilities and user-friendly interface.",
      image: "/chatbot-interface-with-conversation-bubbles.jpg",
      technologies: ["Python", "Machine Learning", "HTML", "CSS", "AI"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Smart Dustbin System",
      description:
        "An IoT-based smart dustbin project that monitors waste levels and optimizes collection routes. Features sensor integration and data visualization for efficient waste management.",
      image: "/smart-dustbin-iot-system-with-sensors.jpg",
      technologies: ["Python", "IoT", "Data Analysis", "NumPy", "System Design"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ]

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              A showcase of my learning projects combining Python, web technologies, and emerging technologies like
              machine learning and IoT to solve real-world problems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <Button size="sm" variant="secondary" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                    <Button size="sm" variant="secondary" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl text-balance">{project.title}</CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-4 text-pretty">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
