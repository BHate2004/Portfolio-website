import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Target } from "lucide-react"

export function ExperienceSection() {
  const learningJourney = [
    {
      title: "Machine Learning Studies",
      focus: "Self-Directed Learning",
      location: "Online & Personal Projects",
      period: "2024 - Present",
      description:
        "Currently diving deep into machine learning concepts, algorithms, and practical applications. Building projects to understand ML workflows and data processing techniques.",
      achievements: [
        "Learning ML fundamentals and algorithms",
        "Working with Python and NumPy for data manipulation",
        "Building AI chatbot project to understand NLP",
      ],
    },
    {
      title: "Web Development & Design",
      focus: "Full-Stack Learning",
      location: "Personal Projects",
      period: "2023 - Present",
      description:
        "Developing skills in web technologies including HTML, CSS, and database design. Creating responsive websites and learning UI/UX design principles using Figma.",
      achievements: [
        "Built aviation website with responsive design",
        "Created hospital management system with database integration",
        "Learned Figma for UI/UX design and prototyping",
      ],
    },
    {
      title: "Python Programming",
      focus: "Core Programming Skills",
      location: "Self-Study & Projects",
      period: "2023 - Present",
      description:
        "Building strong foundation in Python programming, focusing on practical applications in web development, data analysis, and system automation.",
      achievements: [
        "Developed smart dustbin IoT system using Python",
        "Used NumPy for data processing and analysis",
        "Built various automation and system projects",
      ],
    },
  ]

  const education = [
    {
      degree: "Self-Directed Technology Learning",
      school: "Online Courses & Personal Projects",
      location: "Remote Learning",
      period: "2023 - Present",
      focus: "Machine Learning, Python Programming, Web Development",
    },
  ]

  const learningGoals = [
    "Machine Learning Fundamentals",
    "Advanced Python Programming",
    "Database Design & SQL",
    "UI/UX Design with Figma",
    "Web Development Best Practices",
    "AI & Data Science Applications",
  ]

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Learning Journey & Education</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              My continuous learning journey in technology, focusing on machine learning, web development, and building
              practical projects.
            </p>
          </div>

          {/* Learning Journey */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold mb-8">Learning & Project Experience</h3>
            <div className="space-y-6">
              {learningJourney.map((exp, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <div>
                        <CardTitle className="text-xl text-balance">{exp.title}</CardTitle>
                        <p className="text-primary font-semibold">{exp.focus}</p>
                      </div>
                      <div className="flex flex-col md:items-end gap-1">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4 mr-1" />
                          {exp.period}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-1" />
                          {exp.location}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 text-pretty">{exp.description}</p>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Learning & Achievements:</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold mb-8">Education & Learning</h3>
            <div className="grid md:grid-cols-1 gap-6">
              {education.map((edu, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg text-balance">{edu.degree}</CardTitle>
                    <p className="text-primary font-semibold">{edu.school}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-muted-foreground mb-2">
                      <Calendar className="h-4 w-4 mr-1" />
                      {edu.period}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground mb-3">
                      <MapPin className="h-4 w-4 mr-1" />
                      {edu.location}
                    </div>
                    <p className="text-sm text-muted-foreground">{edu.focus}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Learning Goals */}
          <div>
            <h3 className="text-2xl font-semibold mb-8">Current Learning Focus</h3>
            <div className="flex flex-wrap gap-3">
              {learningGoals.map((goal, index) => (
                <Badge key={index} variant="secondary" className="text-sm py-2 px-4">
                  <Target className="h-3 w-3 mr-1" />
                  {goal}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
