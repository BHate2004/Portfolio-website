import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Code, Palette, Database } from "lucide-react"

export function AboutSection() {
  const skills = [
    "Python",
    "NumPy",
    "HTML",
    "CSS",
    "SQL",
    "Figma",
    "Machine Learning",
    "Web Development",
    "Database Design",
    "UI/UX Design",
  ]

  const highlights = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "Machine Learning",
      description: "Currently learning ML concepts and frameworks to build intelligent applications.",
    },
    {
      icon: <Code className="h-6 w-6" />,
      title: "Python Development",
      description: "Proficient in Python programming with experience in NumPy for data manipulation.",
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: "UI/UX Design",
      description: "Skilled in Figma for creating user-friendly interfaces and design prototypes.",
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Web Technologies",
      description: "Strong foundation in HTML, CSS, and SQL for building complete web solutions.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">About Me</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              I'm a passionate developer who loves combining artificial intelligence with beautiful, functional design
              to create meaningful digital experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-semibold mb-6">My Journey</h3>
              <p className="text-muted-foreground mb-4 text-pretty">
                I'm at the beginning of my exciting journey in technology, currently focused on learning machine
                learning and building practical projects. With a strong foundation in Python, web technologies, and
                design tools, I'm passionate about creating solutions that combine technical functionality with great
                user experience.
              </p>
              <p className="text-muted-foreground text-pretty">
                Through hands-on projects like hospital management systems, aviation websites, chatbots, and smart
                dustbin solutions, I'm developing my skills in both frontend and backend development while exploring the
                fascinating world of AI and machine learning.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <Card key={index} className="p-4 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="text-primary mb-3">{highlight.icon}</div>
                    <h4 className="font-semibold mb-2 text-sm">{highlight.title}</h4>
                    <p className="text-xs text-muted-foreground text-pretty">{highlight.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-6 text-center">Skills & Technologies</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {skills.map((skill, index) => (
                <Badge key={index} variant="secondary" className="text-sm py-2 px-4">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
