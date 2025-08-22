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
    const { audioUrl, imageUrl, webhook } = await req.json()

    if (!audioUrl) {
      throw new Error('Audio URL is required')
    }

    const didApiKey = Deno.env.get('DID_API_KEY')
    if (!didApiKey) {
      throw new Error('D-ID API key not configured')
    }

    console.log('Creating D-ID talking photo with audio:', audioUrl)

    // Create talking photo animation
    const response = await fetch('https://api.d-id.com/talks', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${btoa(didApiKey)}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        source_url: imageUrl || 'https://create-images-results.d-id.com/api_docs/assets/noelle.jpeg',
        script: {
          type: 'audio',
          audio_url: audioUrl,
        },
        config: {
          fluent: false,
          pad_audio: 0.0,
          stitch: true,
          result_format: 'mp4'
        },
        ...(webhook && { webhook })
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('D-ID API error:', errorText)
      throw new Error(`D-ID API error: ${response.status} - ${errorText}`)
    }

    const result = await response.json()
    console.log('D-ID animation created:', result.id)

    return new Response(
      JSON.stringify({ 
        id: result.id,
        status: result.status,
        result_url: result.result_url,
        created_at: result.created_at
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      },
    )
  } catch (error) {
    console.error('Error in animate-avatar function:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      },
    )
  }
})