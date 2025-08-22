import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { animationId } = await req.json()

    if (!animationId) {
      throw new Error('Animation ID is required')
    }

    const didApiKey = Deno.env.get('DID_API_KEY')
    if (!didApiKey) {
      throw new Error('D-ID API key not configured')
    }

    console.log('Checking D-ID animation status:', animationId)

    const response = await fetch(`https://api.d-id.com/talks/${animationId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${btoa(didApiKey)}`,
      },
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('D-ID API error:', errorText)
      throw new Error(`D-ID API error: ${response.status} - ${errorText}`)
    }

    const result = await response.json()
    console.log('D-ID animation status:', result.status)

    return new Response(
      JSON.stringify({
        id: result.id,
        status: result.status,
        result_url: result.result_url,
        created_at: result.created_at,
        ...(result.error && { error: result.error })
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      },
    )
  } catch (error) {
    console.error('Error in check-animation-status function:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      },
    )
  }
})