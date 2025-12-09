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
    const transactionId = url.searchParams.get('transactionId')
    const nppTransactionId = url.searchParams.get('nppTransactionId')

    if (!transactionId && !nppTransactionId) {
      return new Response(
        JSON.stringify({ error: 'Transaction ID or NPP Transaction ID required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Query transaction
    let query = supabase
      .from('osko_transactions')
      .select('*')
      .eq('user_id', user.id)

    if (transactionId) {
      query = query.eq('id', transactionId)
    } else {
      query = query.eq('npp_transaction_id', nppTransactionId)
    }

    const { data: transaction, error } = await query.single()

    if (error || !transaction) {
      return new Response(
        JSON.stringify({ error: 'Transaction not found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Get fraud monitoring data if exists
    const { data: fraudData } = await supabase
      .from('osko_fraud_monitoring')
      .select('*')
      .eq('transaction_id', transaction.id)
      .single()

    const response = {
      transactionId: transaction.id,
      nppTransactionId: transaction.npp_transaction_id,
      endToEndId: transaction.end_to_end_id,
      status: transaction.status,
      amount: parseFloat(transaction.amount),
      currency: transaction.currency,
      transactionType: transaction.transaction_type,
      
      sender: {
        accountNumber: transaction.sender_account_number,
        bsb: transaction.sender_bsb,
        name: transaction.sender_name,
        payId: transaction.sender_payid
      },
      
      receiver: {
        accountNumber: transaction.receiver_account_number,
        bsb: transaction.receiver_bsb,
        name: transaction.receiver_name,
        payId: transaction.receiver_payid
      },
      
      reference: transaction.reference,
      description: transaction.description,
      
      timing: {
        initiatedAt: transaction.initiated_at,
        completedAt: transaction.completed_at,
        settlementDate: transaction.settlement_date
      },
      
      security: {
        fraudScore: parseFloat(transaction.fraud_score || '0'),
        fraudFlags: transaction.fraud_flags || [],
        securityChecksPassed: transaction.security_checks_passed,
        riskLevel: fraudData?.risk_level || 'low'
      },
      
      error: transaction.error_code ? {
        code: transaction.error_code,
        message: transaction.error_message
      } : null,
      
      metadata: {
        channel: transaction.channel,
        retryCount: transaction.retry_count
      }
    }

    return new Response(
      JSON.stringify(response),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Osko status error:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})