import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'npm:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
}

// Email validation
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Phone validation (Australian format)
const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^(\+61|0)[2-9]\d{8}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

// ABN validation (basic format check)
const isValidABN = (abn: string): boolean => {
  const abnRegex = /^\d{11}$/
  return abnRegex.test(abn.replace(/\s/g, ''))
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
    const payidId = url.pathname.split('/').pop()

    // GET - List user's PayIDs
    if (req.method === 'GET' && !payidId) {
      const { data: payids, error } = await supabase
        .from('payid_registry')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) {
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ payids: payids || [] }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // POST - Create new PayID
    if (req.method === 'POST') {
      const { payid, payidType, accountNumber, bsb, accountName } = await req.json()

      // Validation
      if (!payid || !payidType || !accountNumber || !bsb || !accountName) {
        return new Response(
          JSON.stringify({ error: 'All fields are required' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Validate PayID format based on type
      let isValidPayId = false
      switch (payidType) {
        case 'email':
          isValidPayId = isValidEmail(payid)
          break
        case 'phone':
          isValidPayId = isValidPhone(payid)
          break
        case 'abn':
          isValidPayId = isValidABN(payid)
          break
        default:
          return new Response(
            JSON.stringify({ error: 'Invalid PayID type' }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          )
      }

      if (!isValidPayId) {
        return new Response(
          JSON.stringify({ error: `Invalid ${payidType} format` }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Check if PayID already exists
      const { data: existing } = await supabase
        .from('payid_registry')
        .select('id')
        .eq('payid', payid)
        .eq('payid_type', payidType)
        .single()

      if (existing) {
        return new Response(
          JSON.stringify({ error: 'PayID already registered' }),
          { status: 409, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Generate verification code for email/phone
      const verificationCode = payidType !== 'abn' ? 
        Math.random().toString(36).substr(2, 6).toUpperCase() : null

      const { data: newPayId, error: insertError } = await supabase
        .from('payid_registry')
        .insert({
          user_id: user.id,
          payid: payid,
          payid_type: payidType,
          account_number: accountNumber,
          bsb: bsb,
          account_name: accountName,
          is_verified: payidType === 'abn', // ABN doesn't need verification in this mock
          verification_code: verificationCode,
          verification_expires_at: verificationCode ? 
            new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() : null
        })
        .select()
        .single()

      if (insertError) {
        return new Response(
          JSON.stringify({ error: insertError.message }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // In production, send verification code via email/SMS
      console.log(`Verification code for ${payid}: ${verificationCode}`)

      return new Response(
        JSON.stringify({
          payid: newPayId,
          message: verificationCode ? 
            `Verification code sent to ${payid}` : 
            'PayID registered successfully'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // PUT - Update/Verify PayID
    if (req.method === 'PUT' && payidId) {
      const { verificationCode, isActive } = await req.json()

      const { data: payidRecord, error: fetchError } = await supabase
        .from('payid_registry')
        .select('*')
        .eq('id', payidId)
        .eq('user_id', user.id)
        .single()

      if (fetchError || !payidRecord) {
        return new Response(
          JSON.stringify({ error: 'PayID not found' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const updates: any = {}

      // Handle verification
      if (verificationCode) {
        if (payidRecord.verification_code !== verificationCode) {
          return new Response(
            JSON.stringify({ error: 'Invalid verification code' }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          )
        }

        if (new Date() > new Date(payidRecord.verification_expires_at)) {
          return new Response(
            JSON.stringify({ error: 'Verification code expired' }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          )
        }

        updates.is_verified = true
        updates.verification_code = null
        updates.verification_expires_at = null
      }

      // Handle activation/deactivation
      if (typeof isActive === 'boolean') {
        updates.is_active = isActive
      }

      if (Object.keys(updates).length === 0) {
        return new Response(
          JSON.stringify({ error: 'No updates provided' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      const { data: updatedPayId, error: updateError } = await supabase
        .from('payid_registry')
        .update(updates)
        .eq('id', payidId)
        .eq('user_id', user.id)
        .select()
        .single()

      if (updateError) {
        return new Response(
          JSON.stringify({ error: updateError.message }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ 
          payid: updatedPayId,
          message: verificationCode ? 'PayID verified successfully' : 'PayID updated successfully'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // DELETE - Remove PayID
    if (req.method === 'DELETE' && payidId) {
      const { error } = await supabase
        .from('payid_registry')
        .delete()
        .eq('id', payidId)
        .eq('user_id', user.id)

      if (error) {
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      return new Response(
        JSON.stringify({ message: 'PayID removed successfully' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('PayID manage error:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})