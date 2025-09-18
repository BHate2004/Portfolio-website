import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "Hospital Management System",
      description:
        "A comprehensive healthcare management solution built with Python and SQL database integration. Features patient records, appointment scheduling, and medical inventory management.",
      image: "/hospital-management-dashboard.png",
      technologies: ["Python", "SQL", "HTML", "CSS"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
    },
    {
      title: "Aviation Website",
      description:
        "Modern aviation website with flight booking capabilities and responsive design. Built using web technologies with focus on user experience and accessibility.",
      image: "/aviation-website-with-planes-and-booking-interface.jpg",
      technologies: ["HTML", "CSS", "JavaScript", "Figma"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
    },
    {
      title: "AI Chatbot",
      description:
        "Intelligent chatbot application leveraging machine learning concepts. Designed to provide automated customer support with natural language processing capabilities.",
      image: "/chatbot-interface-with-conversation-bubbles.jpg",
      technologies: ["Python", "Machine Learning", "HTML", "CSS"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      title: "Smart Dustbin System",
      description:
        "IoT-based smart waste management solution with sensor integration. Monitors fill levels and optimizes collection routes for efficient waste management.",
      image: "/smart-dustbin-iot-system-with-sensors.jpg",
      technologies: ["Python", "IoT", "Database", "Web Interface"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
  ]

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Here are some of the projects I've built while learning and developing my skills in web development,
              machine learning, and system design.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    {project.featured && (
                      <Badge variant="secondary" className="ml-2">
                        Featured
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-pretty">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </Button>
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
