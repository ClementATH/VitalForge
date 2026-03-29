import Anthropic from '@anthropic-ai/sdk'

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY not configured' })
  }

  const { image } = req.body
  if (!image) {
    return res.status(400).json({ error: 'No image provided' })
  }

  // Strip data URL prefix if present (e.g., "data:image/jpeg;base64,...")
  const base64Data = image.replace(/^data:image\/\w+;base64,/, '')

  const client = new Anthropic({ apiKey })

  try {
    const response = await client.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: 'image/jpeg',
                data: base64Data,
              },
            },
            {
              type: 'text',
              text: `Analyze this food image. Identify each distinct food item visible and estimate its nutritional content.

Return ONLY a valid JSON array (no markdown, no explanation) with this exact structure:
[
  {
    "name": "Food Name (with portion estimate)",
    "cal": <calories as integer>,
    "protein": <grams protein as number>,
    "carbs": <grams carbs as number>,
    "fat": <grams fat as number>,
    "confidence": <your confidence 60-99 as integer>
  }
]

Guidelines:
- Estimate realistic portion sizes based on what you see
- Use standard USDA nutritional values for the identified foods
- Include ALL distinct food items visible (sides, drinks, sauces, etc.)
- If you see a plate with multiple items, list each separately
- Confidence should reflect how certain you are about the identification
- If you cannot identify any food, return an empty array []
- Return ONLY the JSON array, nothing else`,
            },
          ],
        },
      ],
    })

    const text = response.content[0].text.trim()

    // Parse the JSON response - handle potential markdown wrapping
    let items
    try {
      const jsonStr = text.replace(/^```json?\s*/, '').replace(/\s*```$/, '')
      items = JSON.parse(jsonStr)
    } catch {
      console.error('Failed to parse Claude response:', text)
      return res.status(500).json({
        error: 'Failed to parse food analysis results',
        raw: text,
      })
    }

    // Validate and sanitize the response
    if (!Array.isArray(items)) {
      return res.status(500).json({ error: 'Invalid response format' })
    }

    const sanitized = items.map(item => ({
      name: String(item.name || 'Unknown Food'),
      cal: Math.round(Number(item.cal) || 0),
      protein: Math.round(Number(item.protein) * 10) / 10 || 0,
      carbs: Math.round(Number(item.carbs) * 10) / 10 || 0,
      fat: Math.round(Number(item.fat) * 10) / 10 || 0,
      confidence: Math.min(99, Math.max(60, Math.round(Number(item.confidence) || 75))),
    }))

    return res.status(200).json({ items: sanitized })
  } catch (err) {
    console.error('Claude API error:', err)
    return res.status(500).json({
      error: 'Failed to analyze image',
      message: err.message,
    })
  }
}
