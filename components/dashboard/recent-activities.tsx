"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { formatDistanceToNow } from "date-fns"
import { DollarSign, UserPlus, Calendar, BookOpen } from "lucide-react"

interface Activity {
  id: string
  type: "donation" | "member" | "event" | "sacrament"
  title: string
  description: string
  user?: {
    name: string
    avatar?: string
  }
  amount?: number
  timestamp: string
}

interface RecentActivitiesProps {
  activities: Activity[]
}

export function RecentActivities({ activities }: RecentActivitiesProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "donation":
        return <DollarSign className="w-4 h-4 text-green-600" />
      case "member":
        return <UserPlus className="w-4 h-4 text-blue-600" />
      case "event":
        return <Calendar className="w-4 h-4 text-purple-600" />
      case "sacrament":
        return <BookOpen className="w-4 h-4 text-amber-600" />
      default:
        return null
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case "donation":
        return "bg-green-50 border-green-200"
      case "member":
        return "bg-blue-50 border-blue-200"
      case "event":
        return "bg-purple-50 border-purple-200"
      case "sacrament":
        return "bg-amber-50 border-amber-200"
      default:
        return "bg-gray-50 border-gray-200"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Recent Activities</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No recent activities</p>
        ) : (
          activities.map((activity) => (
            <div
              key={activity.id}
              className={`flex items-start gap-3 p-3 rounded-lg border ${getActivityColor(activity.type)}`}
            >
              <div className="flex-shrink-0 mt-1">{getActivityIcon(activity.type)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-gray-900 truncate">{activity.title}</h4>
                  <span className="text-xs text-gray-500">
                    {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                <div className="flex items-center justify-between mt-2">
                  {activity.user && (
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={activity.user.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="text-xs">{activity.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-gray-500">{activity.user.name}</span>
                    </div>
                  )}
                  {activity.amount && (
                    <Badge variant="secondary" className="text-xs">
                      {activity.amount.toLocaleString()} XAF
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
