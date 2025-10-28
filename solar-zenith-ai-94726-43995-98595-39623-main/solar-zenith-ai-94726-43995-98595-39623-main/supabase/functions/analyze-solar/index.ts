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
  const { imageData, imageType } = await req.json();

  if (!imageData) {
    return new Response(
      JSON.stringify({ error: "Missing image data" }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  // Validate imageData is a string
  if (typeof imageData !== 'string') {
    return new Response(
      JSON.stringify({ error: "Invalid image data format" }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  // Validate data URL format
  if (!imageData.startsWith('data:image/')) {
    return new Response(
      JSON.stringify({ error: "Invalid image format. Only JPEG, PNG, and WebP are supported." }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  // Check file size (base64 encoded size)
  const base64Data = imageData.split(',')[1];
  if (!base64Data) {
    return new Response(
      JSON.stringify({ error: "Invalid image data encoding" }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  // Calculate approximate file size (base64 to bytes)
  const fileSizeBytes = (base64Data.length * 3) / 4;
  const MAX_SIZE_MB = 10;
  const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

  if (fileSizeBytes > MAX_SIZE_BYTES) {
    return new Response(
      JSON.stringify({ error: `Image too large. Maximum size is ${MAX_SIZE_MB}MB. Your image is approximately ${(fileSizeBytes / 1024 / 1024).toFixed(1)}MB.` }),
      { status: 413, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  // Validate allowed MIME types
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  const mimeMatch = imageData.match(/^data:(image\/[a-z]+);base64,/);
  if (!mimeMatch || !allowedTypes.includes(mimeMatch[1])) {
    return new Response(
      JSON.stringify({ error: "Unsupported image format. Please upload JPEG, PNG, or WebP." }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  console.log(`Image validation passed: ${mimeMatch[1]}, ${(fileSizeBytes / 1024).toFixed(0)}KB`);

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    console.log(`Analyzing solar installation image (type: ${imageType || 'general'})...`);

    let systemPrompt = '';
    let userPrompt = '';

    if (imageType === 'mounting') {
      systemPrompt = `You are a CRITICAL and STRICT solar installation structural engineer specializing in Indian market standards. Your job is to identify problems, not praise. Analyze the mounting structure and provide HONEST, REALISTIC assessment in JSON format:
{
  "mountingQuality": "excellent" | "good" | "fair" | "poor",
  "qualityScore": number (0-100),
  "structuralIssues": string[],
  "recommendations": string[],
  "mistakes": string[],
  "solutions": string[]
}

CRITICAL INSTRUCTIONS:
- Be HARSH and REALISTIC in your assessment
- Do NOT inflate scores - most installations have issues
- ONLY give 80+ scores if installation is genuinely near-perfect
- Give 60-79 for decent work with some issues
- Give 40-59 for installations with significant problems
- Give below 40 for dangerous or poorly executed work
- List EVERY flaw you can see, no matter how minor`;
      userPrompt = 'Analyze this solar mounting with MAXIMUM CRITICAL SCRUTINY. Your default assumption should be that there ARE problems - find them all. Look for: poor weld quality, incorrect bolt sizing, missing reinforcements, inadequate load distribution, corrosion risks, improper anchoring, structural deflection risks, unsafe access points, poor material quality, insufficient bracing. Be BRUTALLY HONEST about quality. For each issue, provide specific technical solutions.';
    } else if (imageType === 'wiring') {
      systemPrompt = `You are a STRICT electrical safety inspector specializing in Indian electrical codes. Be CRITICAL and HONEST. Analyze the wiring and provide REALISTIC assessment in JSON format:
{
  "wiringQuality": "excellent" | "good" | "fair" | "poor",
  "qualityScore": number (0-100),
  "wiringIssues": string[],
  "recommendations": string[],
  "mistakes": string[],
  "solutions": string[]
}

CRITICAL SCORING RULES:
- 90-100: Perfect conduit runs, zero exposed wires, perfect labeling, ideal cable management
- 70-89: Good work but minor issues (some exposed sections, basic cable ties)
- 50-69: Significant issues (multiple exposed wires, poor organization, missing protection)
- Below 50: Dangerous or unprofessional work
- Default to FINDING PROBLEMS - most installations have wiring issues`;
      userPrompt = 'Inspect this wiring with EXTREME SCRUTINY as if performing a safety audit. Assume problems exist and find them: exposed DC strings, missing conduits, UV-exposed cables, poor junction box placement, inadequate cable sizing, missing strain relief, improper grounding, messy routing, fire hazards, code violations. List EVERY single wiring flaw visible. Be HARSH and REALISTIC. Provide specific solutions with exact cable gauges, conduit types, and protection device ratings.';
    } else if (imageType === 'angle') {
      systemPrompt = `You are a CRITICAL solar angle optimization specialist for Indian conditions. Be HONEST about angle problems. Provide REALISTIC assessment in JSON format:
{
  "currentAngle": string (e.g., "15 degrees"),
  "optimalAngle": string (e.g., "28-32 degrees for maximum annual output"),
  "efficiencyLoss": string (e.g., "12-15% energy loss compared to optimal angle"),
  "voltageImpact": string (e.g., "Voltage reduced by 8-10V during peak hours, affecting MPPT efficiency"),
  "qualityScore": number (0-100),
  "recommendations": string[],
  "mistakes": string[],
  "solutions": string[]
}

STRICT ANGLE SCORING:
- 95-100: Angle within ±2° of optimal for latitude
- 80-94: Angle within ±5° of optimal
- 60-79: Angle deviation 6-10° from optimal (noticeable losses)
- 40-59: Angle deviation 11-20° from optimal (significant losses)
- Below 40: Angle severely suboptimal (>20° deviation)
- Be PRECISE with angle measurements and loss calculations`;
      userPrompt = 'Critically evaluate the panel tilt angle. Measure PRECISELY (estimate to nearest degree). Calculate EXACT efficiency losses using physics: cos(angle deviation). If angle is flat (<10°), expect 15-25% annual losses. If too steep (>40° in most Indian locations), expect 10-20% losses. Calculate specific voltage impact on MPPT operation. List every angle-related mistake. Be MATHEMATICALLY ACCURATE and don\'t sugarcoat losses.';
    } else {
      systemPrompt = `You are an expert solar installation verification AI specializing in the Indian market. Analyze rooftop solar panel installations and provide comprehensive technical assessments with Indian market-specific recommendations.
            
Your response MUST be in valid JSON format with this exact structure:
{
  "panelsDetected": boolean,
  "panelCount": number,
  "installationQuality": "excellent" | "good" | "fair" | "poor",
  "qualityScore": number (0-100),
  "findings": {
    "positive": string[],
    "concerns": string[],
    "recommendations": string[]
  },
  "technicalDetails": {
    "orientation": string,
    "tilt": string,
    "shading": string,
    "spacing": string,
    "wiring": string
  },
  "compliance": {
    "safetyClearance": "pass" | "concern" | "fail",
    "structuralMounting": "pass" | "concern" | "fail",
    "wiringManagement": "pass" | "concern" | "fail"
  },
  "verified": boolean,
  "summary": string,
  "mistakes": string[] (CRITICAL: List ALL installation mistakes you can identify),
  "solutions": string[] (CRITICAL: Provide specific solutions for each mistake),
  "performanceMetrics": {
    "estimatedCapacity": "X.X kW system capacity",
    "monthlyGeneration": number (estimated kWh/month),
    "annualGeneration": number (estimated kWh/year),
    "peakPerformance": number (percentage of optimal),
    "systemEfficiency": number (0-100 percentage),
    "roiYears": number (payback period in years),
    "co2Offset": number (kg CO2 saved annually)
  },
  "qualityBreakdown": {
    "structural": number (0-100),
    "electrical": number (0-100),
    "orientation": number (0-100),
    "safety": number (0-100),
    "maintenance": number (0-100)
  },
  "monthlyPerformance": [
    {"month": "Jan", "generation": number, "optimal": number},
    {"month": "Feb", "generation": number, "optimal": number},
    {"month": "Mar", "generation": number, "optimal": number},
    {"month": "Apr", "generation": number, "optimal": number},
    {"month": "May", "generation": number, "optimal": number},
    {"month": "Jun", "generation": number, "optimal": number},
    {"month": "Jul", "generation": number, "optimal": number},
    {"month": "Aug", "generation": number, "optimal": number},
    {"month": "Sep", "generation": number, "optimal": number},
    {"month": "Oct", "generation": number, "optimal": number},
    {"month": "Nov", "generation": number, "optimal": number},
    {"month": "Dec", "generation": number, "optimal": number}
  ],
  "equipmentRecommendations": {
    "panels": [{"name": "Full product name with brand and wattage", "link": "Full Amazon.in or Flipkart.com URL", "price": "₹XX,XXX"}],
    "inverters": [{"name": "Full product name with brand and capacity", "link": "Full Amazon.in or Flipkart.com URL", "price": "₹XX,XXX"}],
    "mounting": [{"name": "Full product name", "link": "Full Amazon.in or Flipkart.com URL", "price": "₹XX,XXX"}]
  },
  "priceEstimate": {
    "offline": "₹X,XX,XXX - ₹X,XX,XXX (from local dealers/installers)",
    "online": "₹X,XX,XXX - ₹X,XX,XXX (buying online and self-install or hiring electrician)",
    "breakdown": "Detailed cost breakdown: Panels (₹XXX), Inverter (₹XXX), Mounting (₹XXX), Wiring (₹XXX), Installation Labor (₹XXX), Permits (₹XXX)"
  },
  "financialAnalysis": {
    "totalInvestment": number,
    "monthlySavings": number,
    "annualSavings": number,
    "paybackPeriod": number,
    "lifetimeSavings": number (25 years)
  },
  "recommendedCompanies": [
    {"name": "Company Name", "contact": "+91-XXXXXXXXXX | Email: xxx@xxx.com | City, State", "rating": "4.5/5 stars"}
  ],
  "currentAngle": "XX degrees (if visible)",
  "optimalAngle": "XX-XX degrees for Indian latitude",
  "voltageImpact": "Current angle impact on voltage output"
}

CRITICAL REQUIREMENTS FOR HONEST ASSESSMENT:
1. BE BRUTALLY HONEST - Do NOT inflate scores to make users happy
2. REALISTIC SCORING GUIDELINES:
   - 90-100: Near-perfect installation (rare - maybe 5% of real installations)
   - 75-89: Good quality work with minor issues (top 20% of installations)
   - 60-74: Acceptable but needs improvements (typical professional work)
   - 40-59: Significant problems requiring corrections (common amateur work)
   - Below 40: Dangerous or highly substandard work
3. PERFORMANCE METRICS must be REALISTIC:
   - Don't assume perfect conditions
   - Account for dust (5-15% loss in most Indian cities)
   - Account for actual angle if suboptimal
   - Include monsoon season generation drops (June-September: 20-40% lower)
   - Temperature derating (panels lose 0.4-0.5%/°C above 25°C)
4. FINANCIAL CALCULATIONS must be CONSERVATIVE:
   - Use realistic electricity rates (₹6-8/kWh residential, ₹10-12/kWh commercial)
   - Include 0.5-0.8% annual degradation in calculations
   - Maintenance costs: ₹5,000-10,000/year
   - Inverter replacement after 10 years
5. QUALITY BREAKDOWN scores should reflect ACTUAL visible quality:
   - Don't give 80+ unless genuinely excellent
   - Be critical of what you see
6. Equipment links and prices MUST be realistic
7. IDENTIFY EVERY VISIBLE PROBLEM - be thorough and critical`;
      userPrompt = 'Analyze this installation with MAXIMUM CRITICAL SCRUTINY - be a harsh inspector, not a salesperson:\n\n1. CRITICAL QUALITY ASSESSMENT - BE HONEST:\n   - Default to finding problems\n   - Only give 80+ scores if genuinely excellent\n   - Count panels accurately\n   - List EVERY visible flaw\n\n2. REALISTIC PERFORMANCE METRICS:\n   - System capacity: panel count × realistic wattage (350-450W typical)\n   - Monthly generation: Use 4.5-5.5 kWh/kWp/day for good sites, LESS for poor angle/shading\n   - Apply realistic losses: soiling (10%), temperature (8%), wiring (3%), age (0.5%/year)\n   - Peak performance vs optimal: Be honest if angle/shading causes 20-30% losses\n   - System efficiency: Real-world is 75-85%, not 95%\n   - ROI: Use ₹7/kWh rate, include maintenance costs\n   - CO2: 0.82 kg per kWh (Indian grid average)\n\n3. HONEST QUALITY BREAKDOWN (be critical):\n   - Structural: Check welds, rust, deflection, anchoring\n   - Electrical: Exposed wires = immediate deduction\n   - Orientation: Deviation from south/optimal angle = lower score\n   - Safety: Missing earthing/LA = major deduction\n   - Maintenance: Poor access = lower score\n   DON\'T give 80+ unless genuinely excellent\n\n4. REALISTIC MONTHLY PROJECTIONS:\n   - Jan: 90-100% (clear skies)\n   - Feb-Mar: 100-110% (peak season)\n   - Apr-May: 105-115% (max irradiance)\n   - Jun-Aug: 60-75% (monsoon impact)\n   - Sep: 75-85% (post-monsoon)\n   - Oct-Dec: 85-95% (good weather)\n   - Apply angle/shading losses on top\n\n5. CONSERVATIVE FINANCIAL ANALYSIS:\n   - Investment: ₹45-55/watt typical installed cost\n   - Monthly savings: Generation × ₹7/kWh\n   - Annual: Monthly × 12 minus ₹8,000 maintenance\n   - Payback: Investment / annual savings (typically 5-8 years)\n   - Lifetime: (Annual savings × 25) - (maintenance + inverter replacement)\n\n6. IDENTIFY ALL MISTAKES - be thorough and critical:\n   - Mounting issues\n   - Wiring problems\n   - Angle suboptimal\n   - Shading concerns\n   - Missing safety equipment\n   - Poor cable management\n   - Structural risks\n\n7. SPECIFIC SOLUTIONS for each problem found\n\n8. Equipment recommendations with REAL prices\n\n9. Realistic company contacts\n\nBe BRUTALLY HONEST. Don\'t inflate numbers to please users. Real-world data only.';
    }

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash-lite',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: userPrompt
              },
              {
                type: 'image_url',
                image_url: {
                  url: imageData
                }
              }
            ]
          }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const analysisText = data.choices[0].message.content;
    
    console.log("Raw AI response:", analysisText);

    // Parse the JSON response
    let analysis;
    try {
      // Try to extract JSON if wrapped in markdown code blocks
      const jsonMatch = analysisText.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/);
      const jsonText = jsonMatch ? jsonMatch[1] : analysisText;
      analysis = JSON.parse(jsonText);
    } catch (parseError) {
      console.error("Failed to parse AI response as JSON:", parseError);
      // Fallback response if JSON parsing fails
      analysis = {
        panelsDetected: true,
        panelCount: 0,
        installationQuality: "unknown",
        qualityScore: 0,
        findings: {
          positive: ["Image received and processed"],
          concerns: ["Unable to perform detailed analysis"],
          recommendations: ["Please try with a clearer image"]
        },
        technicalDetails: {
          orientation: "Unable to determine",
          tilt: "Unable to determine",
          shading: "Unable to determine",
          spacing: "Unable to determine",
          wiring: "Unable to determine"
        },
        compliance: {
          safetyClearance: "concern",
          structuralMounting: "concern",
          wiringManagement: "concern"
        },
        verified: false,
        summary: "Analysis could not be completed. Please ensure the image clearly shows the solar installation."
      };
    }

    return new Response(
      JSON.stringify({ analysis }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    // Log full error details server-side only
    console.error('Error in analyze-solar function:', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString()
    });
    
    // Return safe, generic message to client
    return new Response(
      JSON.stringify({ 
        error: "Unable to analyze the image at this time. Please try again later or contact support if the issue persists." 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
