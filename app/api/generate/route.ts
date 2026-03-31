import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { tournamentType, matchups, teamStats, seedings, historicalData } = await req.json();

    if (!matchups) {
      return NextResponse.json({ error: "Matchup information is required." }, { status: 400 });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are an expert sports analyst and data-driven bracket prediction specialist. Use statistical reasoning, historical data patterns, and team performance metrics to generate win probability estimates.";

    const userPrompt = `Generate a bracket prediction and win probability analysis for:

- Tournament Type: ${tournamentType || "Custom"}
- Matchups: ${matchups}
- Team Performance Statistics: ${teamStats || "Not provided"}
- Seedings / Rankings: ${seedings || "Not provided"}
- Head-to-Head / Historical Data: ${historicalData || "Not provided"}

Please provide:

1. **Win Probability Framework** — Explain the methodology used to estimate win probabilities (e.g., seed-based historical win rates, statistical adjustments based on differentials, home advantage considerations).
2. **Matchup-by-Matchup Win Probability Estimates** — For each matchup described in "${matchups}", estimate:
   - Win probability for each team (expressed as %)
   - Key factors driving the probability (point differential, defense ranking, seed, H2H history)
   - Upset potential rating (Low / Moderate / High)
3. **Bracket Projection** — Based on the matchups and probabilities, project the bracket outcome:
   - Round-by-round advancement predictions
   - Likely finalist
   - Championship winner with confidence level
4. **Statistical Factors Considered** — Which performance metrics from "${teamStats || 'not provided'}" are most predictive for ${tournamentType || "this tournament type"}?
5. **Historical Seed-Based Probabilities** — If applicable (e.g., NCAA tournament), use historical seed vs. seed win rates to inform predictions.
6. **Head-to-Head Adjustments** — If historical data "${historicalData}" is provided, adjust probabilities based on specific H2H results.
7. **Cinderella / Upset Analysis** — Identify the most likely upset candidates based on the data, with specific reasoning.
8. **Confidence Calibration** — Which predictions have the highest confidence (closest to 50/50 vs. heavily favored) and why?
9. **Limitations** — Acknowledge that tournament outcomes involve randomness, March Madness-style chaos is real, and statistical favorites lose regularly.

Format with clear matchup tables showing win probabilities. Include percentage breakdowns and reasoning for each prediction.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";

    return NextResponse.json({ output });
  } catch (error: any) {
    console.error("DeepSeek API error:", error?.message || error);
    return NextResponse.json(
      { error: "Failed to generate bracket predictions. Please try again." },
      { status: 500 }
    );
  }
}
