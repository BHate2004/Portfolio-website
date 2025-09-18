import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, BookOpen, Code, Lightbulb } from "lucide-react"

export function ExperienceSection() {
  const learningJourney = [
    {
      icon: <BookOpen className="h-5 w-5" />,
      title: "Learning Machine Learning",
      period: "2024 - Present",
      description:
        "Currently studying ML concepts, algorithms, and frameworks. Exploring supervised learning, data preprocessing, and model evaluation techniques.",
      skills: ["Python", "NumPy", "Data Analysis", "ML Algorithms"],
      type: "learning",
    },
    {
      icon: <Code className="h-5 w-5" />,
      title: "Web Development Projects",
      period: "2023 - Present",
      description:
        "Building various web applications including hospital management systems and aviation websites. Focusing on full-stack development and user experience design.",
      skills: ["HTML", "CSS", "JavaScript", "SQL", "Database Design"],
      type: "project",
    },
    {
      icon: <Lightbulb className="h-5 w-5" />,
      title: "UI/UX Design Learning",
      period: "2023 - Present",
      description:
        "Developing design skills using Figma to create user-friendly interfaces and prototypes. Learning design principles and user-centered design approaches.",
      skills: ["Figma", "UI Design", "UX Principles", "Prototyping"],
      type: "learning",
    },
    {
      icon: <GraduationCap className="h-5 w-5" />,
      title: "Self-Directed Learning",
      period: "2022 - Present",
      description:
        "Embarking on a self-directed learning journey in technology. Building foundational knowledge in programming, databases, and system design through hands-on projects.",
      skills: ["Python Programming", "Problem Solving", "Project Management"],
      type: "education",
    },
  ]

  const getTypeColor = (type) => {
    switch (type) {
      case "learning":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "project":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "education":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Learning Journey</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              My path in technology is just beginning. Here's how I'm building my skills and knowledge through
              continuous learning and hands-on projects.
            </p>
          </div>

          <div className="space-y-6">
            {learningJourney.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="text-primary mt-1">{item.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                        <Badge className={getTypeColor(item.type)} variant="secondary">
                          {item.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground font-medium">{item.period}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-pretty">{item.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="p-6 bg-primary/5 border-primary/20">
              <h3 className="text-xl font-semibold mb-2">Ready for New Opportunities</h3>
              <p className="text-muted-foreground text-pretty">
                I'm actively seeking internships, entry-level positions, or collaborative projects where I can apply my
                growing skills and continue learning from experienced professionals.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
