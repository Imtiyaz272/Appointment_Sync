"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facultyMembers, students } from "@/lib/sample-data"
import { motion } from "framer-motion"

export default function CredentialsList() {
  const [activeTab, setActiveTab] = useState("students")

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="gradient-text">Available Credentials</CardTitle>
        <CardDescription>Use these credentials to test the application</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="students" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="faculty">Faculty</TabsTrigger>
          </TabsList>

          <TabsContent value="students" className="space-y-4">
            {students.map((student) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center p-3 bg-muted rounded-lg"
              >
                <Avatar className="h-10 w-10 mr-3">
                  <AvatarImage src={student.profileImage} alt={student.name} />
                  <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium">{student.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {student.department}, {student.year}
                  </p>
                </div>
                <div className="text-right text-sm">
                  <p className="font-mono bg-background px-2 py-1 rounded">{student.email}</p>
                  <p className="font-mono bg-background px-2 py-1 rounded mt-1">{student.password}</p>
                </div>
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="faculty" className="space-y-4">
            {facultyMembers.map((faculty) => (
              <motion.div
                key={faculty.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center p-3 bg-muted rounded-lg"
              >
                <Avatar className="h-10 w-10 mr-3">
                  <AvatarImage src={faculty.profileImage} alt={faculty.name} />
                  <AvatarFallback>{faculty.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium">{faculty.name}</p>
                  <p className="text-xs text-muted-foreground">{faculty.department}</p>
                </div>
                <div className="text-right text-sm">
                  <p className="font-mono bg-background px-2 py-1 rounded">{faculty.email}</p>
                  <p className="font-mono bg-background px-2 py-1 rounded mt-1">{faculty.password}</p>
                </div>
              </motion.div>
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

