import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'npm:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

interface OskoPaymentRequest {
  amount: number
  receiverPayId: string
  receiverPayIdType: 'email' | 'phone' | 'abn' | 'account'
  reference?: string
  description?: string
  senderAccountNumber: string
  senderBsb: string
}

// Mock NPP API responses for development
const mockNppResponse = (success: boolean = true) => {
  if (success) {
    return {
      nppTransactionId: `NPP${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
      endToEndId: `E2E${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
      status: 'processing',
      estimatedSettlement: new Date(Date.now() + 30000).toISOString() // 30 seconds
    }
  } else {
    return {
      error: 'INVALID_PAYID',
      message: 'The specified PayID could not be resolved'
    }
  }
}

// Fraud detection simulation
const calculateFraudScore = (amount: number, userHistory: any[]): number => {
  let score = 0.0
  
  // Amount-based risk
  if (amount > 5000) score += 0.3
  if (amount > 10000) score += 0.5
  
  // Frequency-based risk (simplified)
  const recentTransactions = userHistory.filter(t => 
    new Date(t.created_at) > new Date(Date.now() - 24 * 60 * 60 * 1000)
  )
  
  if (recentTransactions.length > 10) score += 0.4
  if (recentTransactions.length > 20) score += 0.6
  
  return Math.min(score, 1.0)
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Get user from JWT
    const authHeader = req.headers.get('authorization')
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Authorization required' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const token = authHeader.replace('Bearer ', '')
    const { data: { user }, error: authError } = await supabase.auth.getUser(token)
    
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Invalid token' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const {
      amount,
      receiverPayId,
      receiverPayIdType,
      reference,
      description,
      senderAccountNumber,
      senderBsb
    }: OskoPaymentRequest = await req.json()

    // Validation
    if (!amount || amount <= 0) {
      return new Response(
        JSON.stringify({ error: 'Invalid amount' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (!receiverPayId || !receiverPayIdType) {
      return new Response(
        JSON.stringify({ error: 'Receiver PayID and type required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Check payment limits
    const { data: limits } = await supabase
      .from('osko_payment_limits')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (limits) {
      if (amount > limits.per_transaction_limit) {
        return new Response(
          JSON.stringify({ error: 'Amount exceeds per-transaction limit' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      if (limits.daily_spent + amount > limits.daily_limit) {
        return new Response(
          JSON.stringify({ error: 'Amount exceeds daily limit' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }
    }

    // Get user transaction history for fraud detection
    const { data: userHistory } = await supabase
      .from('osko_transactions')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50)

    // Calculate fraud score
    const fraudScore = calculateFraudScore(amount, userHistory || [])
    const fraudFlags = []
    
    if (fraudScore > 0.7) {
      fraudFlags.push('HIGH_RISK_AMOUNT')
    }
    if (fraudScore > 0.5) {
      fraudFlags.push('ELEVATED_RISK')
    }

    // Mock PayID resolution (in production, this would call NPP PayID resolution service)
    const payIdResolution = {
      accountNumber: '12345678',
      bsb: '123456',
      accountName: 'John Doe'
    }

    // Mock NPP transaction initiation
    const nppResponse = mockNppResponse(Math.random() > 0.1) // 90% success rate

    if (nppResponse.error) {
      return new Response(
        JSON.stringify({ 
          error: nppResponse.error,
          message: nppResponse.message 
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Create transaction record
    const { data: transaction, error: insertError } = await supabase
      .from('osko_transactions')
      .insert({
        user_id: user.id,
        transaction_type: 'send',
        amount: amount,
        sender_account_number: senderAccountNumber,
        sender_bsb: senderBsb,
        sender_name: user.user_metadata?.full_name || 'User',
        receiver_payid: receiverPayId,
        receiver_payid_type: receiverPayIdType,
        receiver_account_number: payIdResolution.accountNumber,
        receiver_bsb: payIdResolution.bsb,
        receiver_name: payIdResolution.accountName,
        reference: reference || '',
        description: description || '',
        npp_transaction_id: nppResponse.nppTransactionId,
        end_to_end_id: nppResponse.endToEndId,
        status: 'processing',
        fraud_score: fraudScore,
        fraud_flags: fraudFlags,
        security_checks_passed: fraudScore < 0.8,
        channel: 'mobile_app',
        ip_address: req.headers.get('x-forwarded-for') || 'unknown'
      })
      .select()
      .single()

    if (insertError) {
      console.error('Transaction insert error:', insertError)
      return new Response(
        JSON.stringify({ error: 'Failed to create transaction' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Update daily spending
    if (limits) {
      await supabase
        .from('osko_payment_limits')
        .update({ 
          daily_spent: limits.daily_spent + amount,
          monthly_spent: limits.monthly_spent + amount
        })
        .eq('user_id', user.id)
    }

    // Create fraud monitoring record if needed
    if (fraudScore > 0.3) {
      await supabase
        .from('osko_fraud_monitoring')
        .insert({
          transaction_id: transaction.id,
          user_id: user.id,
          risk_level: fraudScore > 0.7 ? 'high' : fraudScore > 0.5 ? 'medium' : 'low',
          fraud_indicators: fraudFlags,
          ml_score: fraudScore
        })
    }

    // Simulate real-time processing (in production, this would be handled by NPP)
    setTimeout(async () => {
      const finalStatus = Math.random() > 0.05 ? 'completed' : 'failed' // 95% success rate
      
      await supabase
        .from('osko_transactions')
        .update({
          status: finalStatus,
          completed_at: new Date().toISOString(),
          settlement_date: new Date().toISOString().split('T')[0]
        })
        .eq('id', transaction.id)
    }, 30000) // Complete after 30 seconds

    return new Response(
      JSON.stringify({
        transactionId: transaction.id,
        nppTransactionId: nppResponse.nppTransactionId,
        status: 'processing',
        amount: amount,
        receiver: {
          payId: receiverPayId,
          name: payIdResolution.accountName
        },
        estimatedCompletion: new Date(Date.now() + 30000).toISOString(),
        fraudScore: fraudScore,
        requiresApproval: fraudScore > 0.8
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Osko initiate error:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})