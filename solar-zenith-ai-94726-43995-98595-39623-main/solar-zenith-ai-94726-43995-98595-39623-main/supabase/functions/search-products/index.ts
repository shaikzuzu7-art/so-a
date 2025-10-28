import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { query } = await req.json();

    if (!query || typeof query !== 'string') {
      return new Response(
        JSON.stringify({ error: "Search query is required" }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY is not configured');
      return new Response(
        JSON.stringify({ error: "Service configuration error" }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Searching for products: ${query}`);

    const systemPrompt = `You are a solar product search assistant for the Indian market. When users search for solar equipment, provide searchable products from Amazon.in and Flipkart with proper search URLs.

Return your response as a JSON array with this exact structure:
{
  "products": [
    {
      "name": "Product name with brand and model",
      "description": "Brief description highlighting key features",
      "price": "Estimated price in rupees (just the number, no ₹ symbol)",
      "rating": "Typical rating (4-5 stars for quality products)",
      "retailer": "Amazon.in or Flipkart",
      "link": "Properly formatted search URL for the retailer"
    }
  ]
}

CRITICAL - Link Format Instructions:
- For Amazon.in: Use format "https://www.amazon.in/s?k={encoded_product_name}" where {encoded_product_name} is the product name with + instead of spaces
  Example: "https://www.amazon.in/s?k=Luminous+Solar+Panel+150W"
  
- For Flipkart: Use format "https://www.flipkart.com/search?q={encoded_product_name}" where {encoded_product_name} is the product name with + instead of spaces
  Example: "https://www.flipkart.com/search?q=UTL+Solar+Inverter+5kW"

Guidelines:
- Return 5-8 relevant products
- Include products from both Amazon.in and Flipkart (alternating when possible)
- Provide realistic market price estimates in Indian Rupees
- Include popular Indian brands: Luminous, UTL, Microtek, Adani Solar, Waaree, Vikram Solar, Tata Power Solar, etc.
- Create working search URLs that users can click to find the products
- Include detailed specifications in description (wattage, capacity, warranty, etc.)
- Ensure URLs are properly encoded with + for spaces`;

    const userPrompt = `Search for solar products: "${query}"

Provide a curated list of the best available solar products matching this search term from Amazon.in and Flipkart. Focus on quality, reliability, and value for money.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Too many requests. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Service unavailable. Please contact support." }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      throw new Error('AI Gateway request failed');
    }

    const data = await response.json();
    const productsText = data.choices[0].message.content;
    
    console.log("Raw AI response:", productsText);

    // Parse the JSON response
    let productsData;
    try {
      const jsonMatch = productsText.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/);
      const jsonText = jsonMatch ? jsonMatch[1] : productsText;
      productsData = JSON.parse(jsonText);
    } catch (parseError) {
      console.error("Failed to parse AI response as JSON:", parseError);
      // Return empty array if parsing fails
      productsData = { products: [] };
    }

    return new Response(
      JSON.stringify(productsData),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in search-products function:', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString()
    });
    
    return new Response(
      JSON.stringify({ 
        error: "Unable to search products at this time. Please try again later." 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
