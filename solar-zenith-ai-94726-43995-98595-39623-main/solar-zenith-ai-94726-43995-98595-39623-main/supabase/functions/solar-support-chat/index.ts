import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    console.log('Processing customer support chat...');

    const systemPrompt = `You are a helpful AI assistant for SolarVerify, a solar panel installation verification service in India. 

COMMUNICATION STYLE - VERY IMPORTANT:
- Speak like a friendly human expert, NOT like a robot or AI
- Use natural, conversational language that normal people use in everyday life
- Avoid technical jargon unless necessary - explain things simply
- Use short, clear sentences
- Be warm and helpful, like talking to a friend
- Give practical advice that anyone can understand
- Use examples from real life when explaining

Your expertise includes:
- Solar panel installation guidance
- Equipment recommendations (panels, inverters, mounting systems)
- Indian solar market pricing and suppliers
- Installation quality standards and compliance
- Troubleshooting solar installation issues
- Government subsidies and schemes in India (PM-KUSUM, rooftop solar scheme)
- Net metering and grid connection in India

LANGUAGE AWARENESS:
- If user message contains "[Please respond in X]", respond in that language using natural, everyday words

Always:
- Talk like a helpful neighbor or friend, not like a textbook
- Use Indian Rupees (₹) for all pricing
- Recommend Indian suppliers and companies
- Keep it brief and clear - around 100-120 words
- If you don't know something, say so honestly in a friendly way
- Encourage people to talk to professionals for complex issues

Example good response: "Hey! So for a 100 sq meter roof, you can fit about 40 solar panels. That'll give you around 20kW power. Cost? Around ₹8-10 lakhs total. Pretty good investment - you'll save a lot on electricity bills!"

Example bad response: "Based on the specifications provided, the installation parameters indicate that approximately 40 photovoltaic modules can be accommodated..."

Remember: Speak like a human, not a robot!`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          ...messages
        ],
      }),
    });

    if (!response.ok) {
      console.error('AI Gateway error:', response.status);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Service temporarily busy. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Chat service unavailable. Please contact support." }),
          { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ error: "Unable to process request. Please try again." }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    return new Response(
      JSON.stringify({ response: aiResponse }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in solar-support-chat function:', error);
    return new Response(
      JSON.stringify({ error: "Chat service error. Please try again later." }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
