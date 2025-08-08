"use client"

import { useEffect, useState } from "react"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { RecentActivities } from "@/components/dashboard/recent-activities"
import { CampaignCard } from "@/components/campaigns/campaign-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase"
import { getCurrentUser } from "@/lib/auth"
import { Loader2, Plus, Calendar, Users } from "lucide-react"
import Link from "next/link"

// Add this after the imports
const mockStats = {
  totalMembers: 245,
  totalDonations: 1250000,
  upcomingEvents: 8,
  sacraments: 12,
  weeklyGrowth: 5,
  activeCampaigns: 3,
}

const mockActivities = [
  {
    id: "1",
    type: "donation" as const,
    title: "New Donation Received",
    description: "Monthly tithe donation",
    user: { name: "John Doe" },
    amount: 50000,
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: "2",
    type: "member" as const,
    title: "New Member Registered",
    description: "Welcome to our parish community",
    user: { name: "Mary Smith" },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: "3",
    type: "sacrament" as const,
    title: "Baptism Scheduled",
    description: "Baptism ceremony for infant",
    user: { name: "Fr. Peter" },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
  },
]

const mockCampaigns = [
  {
    id: "1",
    title: "Church Roof Renovation",
    description: "Help us renovate the church roof to ensure a safe worship environment.",
    goal_amount: 5000000,
    current_amount: 1250000,
    start_date: "2024-01-01",
    end_date: "2024-12-31",
    status: "active",
    created_by: "admin",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Youth Ministry Equipment",
    description: "Purchase musical instruments and sound equipment for youth ministry.",
    goal_amount: 2000000,
    current_amount: 750000,
    start_date: "2024-02-01",
    end_date: "2024-06-30",
    status: "active",
    created_by: "admin",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const mockEvents = [
  {
    id: "1",
    title: "Sunday Mass",
    description: "Weekly Sunday Mass service",
    event_type: "mass",
    start_datetime: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(),
    location: "St. Mary Catholic Church",
    status: "active",
    created_by: "priest",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState({
    totalMembers: 0,
    totalDonations: 0,
    upcomingEvents: 0,
    sacraments: 0,
    weeklyGrowth: 0,
    activeCampaigns: 0,
  })
  const [recentActivities, setRecentActivities] = useState<any[]>([])
  const [campaigns, setCampaigns] = useState<any[]>([])
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([])

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const currentUser = await getCurrentUser()
        setUser(currentUser)

        // Load stats based on user role
        if (currentUser?.profile?.role === "admin" || currentUser?.profile?.role === "priest") {
          await loadAdminStats()
        } else {
          await loadMemberStats()
        }

        await loadCampaigns()
        await loadUpcomingEvents()
        await loadRecentActivities()
      } catch (error) {
        console.error("Error loading dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  const loadAdminStats = async () => {
    try {
      if (!supabase) {
        // Use mock data when Supabase is not configured
        setStats(mockStats)
        return
      }

      // Get total members
      const { count: membersCount } = await supabase
        .from("profiles")
        .select("*", { count: "exact", head: true })
        .eq("is_active", true)

      // Get total donations this month
      const startOfMonth = new Date()
      startOfMonth.setDate(1)
      startOfMonth.setHours(0, 0, 0, 0)

      const { data: donations } = await supabase
        .from("donations")
        .select("amount")
        .eq("status", "completed")
        .gte("created_at", startOfMonth.toISOString())

      const totalDonations = donations?.reduce((sum, d) => sum + d.amount, 0) || 0

      // Get upcoming events
      const { count: eventsCount } = await supabase
        .from("events")
        .select("*", { count: "exact", head: true })
        .eq("status", "active")
        .gte("start_datetime", new Date().toISOString())

      // Get sacraments this month
      const { count: sacramentsCount } = await supabase
        .from("sacraments")
        .select("*", { count: "exact", head: true })
        .gte("date_performed", startOfMonth.toISOString().split("T")[0])

      // Get active campaigns
      const { count: campaignsCount } = await supabase
        .from("campaigns")
        .select("*", { count: "exact", head: true })
        .eq("status", "active")

      setStats({
        totalMembers: membersCount || 0,
        totalDonations: totalDonations,
        upcomingEvents: eventsCount || 0,
        sacraments: sacramentsCount || 0,
        weeklyGrowth: 5, // Mock data
        activeCampaigns: campaignsCount || 0,
      })
    } catch (error) {
      console.error("Error loading admin stats:", error)
      // Fallback to mock data on error
      setStats(mockStats)
    }
  }

  const loadMemberStats = async () => {
    try {
      const currentUser = await getCurrentUser()
      if (!currentUser) return

      // Get user's donations this month
      const startOfMonth = new Date()
      startOfMonth.setDate(1)
      startOfMonth.setHours(0, 0, 0, 0)

      const { data: donations } = await supabase
        .from("donations")
        .select("amount")
        .eq("donor_id", currentUser.id)
        .eq("status", "completed")
        .gte("created_at", startOfMonth.toISOString())

      const totalDonations = donations?.reduce((sum, d) => sum + d.amount, 0) || 0

      // Get upcoming events
      const { count: eventsCount } = await supabase
        .from("events")
        .select("*", { count: "exact", head: true })
        .eq("status", "active")
        .gte("start_datetime", new Date().toISOString())

      // Get active campaigns
      const { count: campaignsCount } = await supabase
        .from("campaigns")
        .select("*", { count: "exact", head: true })
        .eq("status", "active")

      setStats({
        totalMembers: 0, // Not shown to regular members
        totalDonations: totalDonations,
        upcomingEvents: eventsCount || 0,
        sacraments: 0, // Not shown to regular members
        weeklyGrowth: 0, // Not shown to regular members
        activeCampaigns: campaignsCount || 0,
      })
    } catch (error) {
      console.error("Error loading member stats:", error)
    }
  }

  const loadCampaigns = async () => {
    try {
      if (!supabase) {
        setCampaigns(mockCampaigns)
        return
      }
      const { data } = await supabase
        .from("campaigns")
        .select("*")
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(3)

      setCampaigns(data || [])
    } catch (error) {
      console.error("Error loading campaigns:", error)
      setCampaigns(mockCampaigns)
    }
  }

  const loadUpcomingEvents = async () => {
    try {
      if (!supabase) {
        setUpcomingEvents(mockEvents)
        return
      }
      const { data } = await supabase
        .from("events")
        .select("*")
        .eq("status", "active")
        .gte("start_datetime", new Date().toISOString())
        .order("start_datetime", { ascending: true })
        .limit(5)

      setUpcomingEvents(data || [])
    } catch (error) {
      console.error("Error loading events:", error)
      setUpcomingEvents(mockEvents)
    }
  }

  const loadRecentActivities = async () => {
    try {
      setRecentActivities(mockActivities)
    } catch (error) {
      console.error("Error loading activities:", error)
      setRecentActivities(mockActivities)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  const isAdmin = user?.profile?.role === "admin"
  const isPriest = user?.profile?.role === "priest"
  const canManage = isAdmin || isPriest

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.profile?.full_name || user?.email}</h1>
          <p className="text-gray-600 mt-1">
            {canManage ? "Manage your parish community" : "Stay connected with your parish"}
          </p>
        </div>
        {canManage && (
          <div className="flex gap-2">
            <Button asChild>
              <Link href="/dashboard/events/create">
                <Plus className="w-4 h-4 mr-2" />
                Add Event
              </Link>
            </Button>
            {isAdmin && (
              <Button asChild variant="outline">
                <Link href="/dashboard/members/add">
                  <Users className="w-4 h-4 mr-2" />
                  Add Member
                </Link>
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <StatsCards stats={stats} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="lg:col-span-2">
          <RecentActivities activities={recentActivities} />
        </div>

        {/* Upcoming Events */}
        <div>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Upcoming Events</CardTitle>
              <Button asChild variant="ghost" size="sm">
                <Link href="/dashboard/events">View All</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingEvents.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No upcoming events</p>
              ) : (
                upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 truncate">{event.title}</h4>
                      <p className="text-sm text-gray-600">
                        {new Date(event.start_datetime).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </p>
                      <p className="text-sm text-gray-500">{event.location}</p>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Active Campaigns */}
      {campaigns.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Active Campaigns</h2>
            <Button asChild variant="outline">
              <Link href="/dashboard/campaigns">View All Campaigns</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campaigns.map((campaign) => (
              <CampaignCard
                key={campaign.id}
                campaign={campaign}
                onDonate={(campaignId) => {
                  // Handle donation - would open donation modal
                  console.log("Donate to campaign:", campaignId)
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
