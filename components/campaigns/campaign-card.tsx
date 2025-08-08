"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import type { Campaign } from "@/lib/supabase"
import { Heart, Target, Calendar } from "lucide-react"
import { format } from "date-fns"
import Image from "next/image"

interface CampaignCardProps {
  campaign: Campaign
  onDonate?: (campaignId: string) => void
}

export function CampaignCard({ campaign, onDonate }: CampaignCardProps) {
  const progressPercentage = (campaign.current_amount / campaign.goal_amount) * 100
  const remainingAmount = campaign.goal_amount - campaign.current_amount

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      case "paused":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {campaign.image_url && (
        <div className="relative h-48 w-full">
          <Image src={campaign.image_url || "/placeholder.svg"} alt={campaign.title} fill className="object-cover" />
        </div>
      )}

      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-semibold line-clamp-2">{campaign.title}</CardTitle>
          <Badge className={getStatusColor(campaign.status)}>{campaign.status}</Badge>
        </div>
        {campaign.description && <p className="text-sm text-gray-600 line-clamp-3">{campaign.description}</p>}
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Progress</span>
            <span className="font-medium">{progressPercentage.toFixed(1)}%</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">{campaign.current_amount.toLocaleString()} XAF raised</span>
            <span className="font-medium">Goal: {campaign.goal_amount.toLocaleString()} XAF</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Target className="w-4 h-4" />
            <span>{remainingAmount.toLocaleString()} XAF remaining</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>
              {campaign.end_date ? `Ends ${format(new Date(campaign.end_date), "MMM dd, yyyy")}` : "No end date"}
            </span>
          </div>
        </div>

        {campaign.status === "active" && onDonate && (
          <Button
            onClick={() => onDonate(campaign.id)}
            className="w-full bg-gradient-to-r from-blue-600 to-amber-600 hover:from-blue-700 hover:to-amber-700"
          >
            <Heart className="w-4 h-4 mr-2" />
            Donate Now
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
