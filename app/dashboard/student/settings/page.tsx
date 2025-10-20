"use client"

import type React from "react"

import { useState, useEffect } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/use-toast"

type UserSettings = {
  name: string
  email: string
  notificationsEnabled: boolean
  theme: "light" | "dark"
}

export default function StudentSettings() {
  const [settings, setSettings] = useState<UserSettings>({
    name: "",
    email: "",
    notificationsEnabled: true,
    theme: "dark",
  })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const storedSettings = localStorage.getItem("userSettings")
    if (storedSettings) {
      setSettings(JSON.parse(storedSettings))
    } else {
      const user = JSON.parse(localStorage.getItem("user") || "{}")
      setSettings((prevSettings) => ({
        ...prevSettings,
        name: user.name || "",
        email: user.email || "",
      }))
    }
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setSettings((prev) => ({ ...prev, [name]: value }))
  }

  const handleSwitchChange = (checked: boolean) => {
    setSettings((prev) => ({ ...prev, notificationsEnabled: checked }))
  }

  const handleThemeChange = () => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === "light" ? "dark" : "light",
    }))
    // In a real app, you'd apply the theme change here
  }

  const handleSave = () => {
    localStorage.setItem("userSettings", JSON.stringify(settings))
    toast({
      title: "Settings saved",
      description: "Your preferences have been updated.",
    })
  }

  if (!mounted) return null

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">Manage your account settings and preferences</p>
        </div>

        <Card className="bg-card">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Update your personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" value={settings.name} onChange={handleInputChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" value={settings.email} onChange={handleInputChange} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
            <CardDescription>Customize your app experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="notifications">Enable Notifications</Label>
              <Switch id="notifications" checked={settings.notificationsEnabled} onCheckedChange={handleSwitchChange} />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="theme">Dark Theme</Label>
              <Switch id="theme" checked={settings.theme === "dark"} onCheckedChange={handleThemeChange} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardFooter className="flex justify-end">
            <Button onClick={handleSave}>Save Changes</Button>
          </CardFooter>
        </Card>
      </div>
    </DashboardLayout>
  )
}

