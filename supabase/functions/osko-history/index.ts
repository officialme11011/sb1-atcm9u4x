import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'npm:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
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

    const url = new URL(req.url)
    const page = parseInt(url.searchParams.get('page') || '1')
    const limit = Math.min(parseInt(url.searchParams.get('limit') || '20'), 100)
    const status = url.searchParams.get('status')
    const type = url.searchParams.get('type') // 'send' or 'receive'
    const fromDate = url.searchParams.get('fromDate')
    const toDate = url.searchParams.get('toDate')

    const offset = (page - 1) * limit

    // Build query
    let query = supabase
      .from('osko_transactions')
      .select('*', { count: 'exact' })
      .eq('user_id', user.id)

    if (status) {
      query = query.eq('status', status)
    }

    if (type) {
      query = query.eq('transaction_type', type)
    }

    if (fromDate) {
      query = query.gte('created_at', fromDate)
    }

    if (toDate) {
      query = query.lte('created_at', toDate)
    }

    const { data: transactions, error, count } = await query
      .range(offset, offset + limit - 1)
      .order('created_at', { ascending: false })

    if (error) {
      return new Response(
        JSON.stringify({ error: error.message }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Get payment limits for summary
    const { data: limits } = await supabase
      .from('osko_payment_limits')
      .select('*')
      .eq('user_id', user.id)
      .single()

    // Calculate summary statistics
    const summary = {
      totalTransactions: count || 0,
      totalSent: 0,
      totalReceived: 0,
      pendingCount: 0,
      completedCount: 0,
      failedCount: 0
    }

    transactions?.forEach(tx => {
      const amount = parseFloat(tx.amount)
      if (tx.transaction_type === 'send') {
        summary.totalSent += amount
      } else {
        summary.totalReceived += amount
      }

      switch (tx.status) {
        case 'pending':
        case 'processing':
          summary.pendingCount++
          break
        case 'completed':
          summary.completedCount++
          break
        case 'failed':
        case 'cancelled':
          summary.failedCount++
          break
      }
    })

    const response = {
      transactions: transactions?.map(tx => ({
        id: tx.id,
        nppTransactionId: tx.npp_transaction_id,
        type: tx.transaction_type,
        status: tx.status,
        amount: parseFloat(tx.amount),
        currency: tx.currency,
        
        counterparty: tx.transaction_type === 'send' ? {
          name: tx.receiver_name,
          payId: tx.receiver_payid,
          payIdType: tx.receiver_payid_type
        } : {
          name: tx.sender_name,
          payId: tx.sender_payid,
          payIdType: tx.sender_payid_type
        },
        
        reference: tx.reference,
        description: tx.description,
        
        timing: {
          initiatedAt: tx.initiated_at,
          completedAt: tx.completed_at,
          settlementDate: tx.settlement_date
        },
        
        fraudScore: parseFloat(tx.fraud_score || '0'),
        
        error: tx.error_code ? {
          code: tx.error_code,
          message: tx.error_message
        } : null
      })) || [],
      
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / limit)
      },
      
      summary,
      
      limits: limits ? {
        dailyLimit: parseFloat(limits.daily_limit),
        dailySpent: parseFloat(limits.daily_spent),
        dailyRemaining: parseFloat(limits.daily_limit) - parseFloat(limits.daily_spent),
        monthlyLimit: parseFloat(limits.monthly_limit),
        monthlySpent: parseFloat(limits.monthly_spent),
        perTransactionLimit: parseFloat(limits.per_transaction_limit)
      } : null
    }

    return new Response(
      JSON.stringify(response),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Osko history error:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})