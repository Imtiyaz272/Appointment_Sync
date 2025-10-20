"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarClock, Award, BookOpen, Users, ArrowRight, Bell, Star } from "lucide-react"
import { motion } from "framer-motion"

// Sample news data
const collegeNews = [
  {
    id: 1,
    title: "Annual Tech Symposium Next Month",
    content:
      "The annual technology symposium will be held next month. Students and faculty are encouraged to participate and showcase their projects.",
    date: "2025-05-15",
    category: "event",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "New Research Grant Awarded",
    content:
      "The Computer Science department has been awarded a prestigious research grant for AI development. Interested students can apply to join the research team.",
    date: "2025-04-10",
    category: "research",
    image: "https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Library Hours Extended During Finals",
    content:
      "The university library will extend its hours during the final examination period to accommodate students' study needs.",
    date: "2025-04-20",
    category: "announcement",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Campus Sustainability Initiative",
    content:
      "Join the new campus sustainability initiative. Volunteers needed for the tree planting event this weekend.",
    date: "2025-04-05",
    category: "event",
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Faculty Excellence Awards",
    content:
      "Nominations are now open for the annual Faculty Excellence Awards. Students can nominate professors who have made significant impacts on their education.",
    date: "2025-04-12",
    category: "announcement",
    image: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=2070&auto=format&fit=crop",
  },
]

// Faculty-specific news
const facultyNews = [
  {
    id: 6,
    title: "Teaching Excellence Workshop",
    content:
      "A workshop on innovative teaching methodologies will be held next week. All faculty members are encouraged to attend.",
    date: "2025-04-08",
    category: "professional",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 7,
    title: "Research Funding Opportunity",
    content: "New research funding opportunities are available. Deadline for proposals is the end of this month.",
    date: "2025-04-15",
    category: "research",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop",
  },
]

// Student-specific news
const studentNews = [
  {
    id: 8,
    title: "Internship Fair Next Week",
    content:
      "Don't miss the internship fair next week. Over 50 companies will be present to recruit students for summer internships.",
    date: "2025-04-07",
    category: "career",
    image: "https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 9,
    title: "Scholarship Applications Open",
    content:
      "Applications for the merit-based scholarships are now open. Check your eligibility and apply before the deadline.",
    date: "2025-04-18",
    category: "financial",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop",
  },
]

const categoryIcons = {
  event: <CalendarClock className="h-4 w-4" />,
  research: <BookOpen className="h-4 w-4" />,
  announcement: <Bell className="h-4 w-4" />,
  professional: <Users className="h-4 w-4" />,
  career: <Award className="h-4 w-4" />,
  financial: <Star className="h-4 w-4" />,
}

const categoryColors = {
  event: "bg-blue-500",
  research: "bg-purple-500",
  announcement: "bg-amber-500",
  professional: "bg-emerald-500",
  career: "bg-pink-500",
  financial: "bg-cyan-500",
}

type NewsFeedProps = {
  role: "student" | "faculty"
}

export default function NewsFeed({ role }: NewsFeedProps) {
  const [news, setNews] = useState<any[]>([])

  useEffect(() => {
    // Combine general news with role-specific news
    const roleSpecificNews = role === "student" ? studentNews : facultyNews
    const combinedNews = [...collegeNews, ...roleSpecificNews]

    // Sort by date (most recent first)
    const sortedNews = combinedNews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    setNews(sortedNews)
  }, [role])

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Bell className="mr-2 h-5 w-5 text-primary" />
          Campus News & Updates
        </CardTitle>
        <CardDescription>Stay informed with the latest news and events</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="all">All News</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="announcements">Announcements</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <motion.div className="space-y-4" variants={containerVariants} initial="hidden" animate="visible">
              {news.slice(0, 3).map((item) => (
                <NewsItem key={item.id} item={item} />
              ))}

              <motion.div variants={itemVariants} className="text-center mt-4">
                <Button variant="outline" size="sm">
                  View All News <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>
            </motion.div>
          </TabsContent>

          <TabsContent value="events">
            <motion.div className="space-y-4" variants={containerVariants} initial="hidden" animate="visible">
              {news
                .filter((item) => item.category === "event")
                .map((item) => (
                  <NewsItem key={item.id} item={item} />
                ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="announcements">
            <motion.div className="space-y-4" variants={containerVariants} initial="hidden" animate="visible">
              {news
                .filter((item) => item.category === "announcement")
                .map((item) => (
                  <NewsItem key={item.id} item={item} />
                ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

function NewsItem({ item }: { item: any }) {
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { type: "spring", stiffness: 100 },
        },
      }}
      whileHover={{ scale: 1.02 }}
      className="flex gap-4 p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors"
    >
      <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
        <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <Badge
            variant="outline"
            className={`text-xs px-2 py-0 ${categoryColors[item.category as keyof typeof categoryColors]}/20`}
          >
            <span className="flex items-center gap-1">
              {categoryIcons[item.category as keyof typeof categoryIcons]}
              {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
            </span>
          </Badge>
          <span className="text-xs text-muted-foreground">{formatDate(item.date)}</span>
        </div>
        <h4 className="font-medium text-sm">{item.title}</h4>
        <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{item.content}</p>
      </div>
    </motion.div>
  )
}

