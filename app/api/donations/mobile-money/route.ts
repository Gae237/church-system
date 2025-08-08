import { type NextRequest, NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

// Mock MTN MoMo API integration
async function processMTNMoMoPayment(phoneNumber: string, amount: number, reference: string) {
  // In a real implementation, you would integrate with MTN MoMo API
  // This is a mock implementation
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        transactionId: `mtn_${Date.now()}`,
        status: "completed",
      })
    }, 2000)
  })
}

// Mock Orange Money API integration
async function processOrangeMoneyPayment(phoneNumber: string, amount: number, reference: string) {
  // In a real implementation, you would integrate with Orange Money API
  // This is a mock implementation
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        transactionId: `orange_${Date.now()}`,
        status: "completed",
      })
    }, 2000)
  })
}

export async function POST(request: NextRequest) {
  try {
    const { donorId, amount, phoneNumber, provider, type, campaignId, notes } = await request.json()

    if (!donorId || !amount || !phoneNumber || !provider) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const supabase = createServerSupabaseClient()

    // Create pending donation record
    const { data: donation, error: donationError } = await supabase
      .from("donations")
      .insert({
        donor_id: donorId,
        amount: Number.parseFloat(amount),
        currency: "XAF",
        type: type || "offering",
        campaign_id: campaignId || null,
        payment_method: provider === "mtn" ? "mtn_momo" : "orange_money",
        status: "pending",
        notes: notes || null,
        anonymous: false,
      })
      .select()
      .single()

    if (donationError) {
      return NextResponse.json({ error: "Failed to create donation record" }, { status: 500 })
    }

    // Process mobile money payment
    let paymentResult
    if (provider === "mtn") {
      paymentResult = await processMTNMoMoPayment(phoneNumber, amount, donation.id)
    } else if (provider === "orange") {
      paymentResult = await processOrangeMoneyPayment(phoneNumber, amount, donation.id)
    } else {
      return NextResponse.json({ error: "Invalid payment provider" }, { status: 400 })
    }

    // Update donation with payment result
    const { error: updateError } = await supabase
      .from("donations")
      .update({
        transaction_id: (paymentResult as any).transactionId,
        status: (paymentResult as any).success ? "completed" : "failed",
      })
      .eq("id", donation.id)

    if (updateError) {
      return NextResponse.json({ error: "Failed to update donation status" }, { status: 500 })
    }

    // If donation is for a campaign, update campaign amount
    if (campaignId && (paymentResult as any).success) {
      const { error: campaignError } = await supabase.rpc("increment_campaign_amount", {
        campaign_id: campaignId,
        amount: Number.parseFloat(amount),
      })

      if (campaignError) {
        console.error("Failed to update campaign amount:", campaignError)
      }
    }

    return NextResponse.json({
      success: (paymentResult as any).success,
      donationId: donation.id,
      transactionId: (paymentResult as any).transactionId,
      status: (paymentResult as any).status,
    })
  } catch (error) {
    console.error("Mobile money payment error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
