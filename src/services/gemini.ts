import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface VisionAlert {
  type: 'flight' | 'train' | 'bus' | 'campus' | 'hospital' | 'event' | 'menu' | 'emergency' | 'general';
  title: string;
  details: string;
  isUrgent: boolean;
  originalText?: string;
  isWatchlistMatch?: boolean;
}

export async function analyzeScreen(
  base64Image: string, 
  targetLanguage: string = 'English',
  watchlist: string[] = []
): Promise<VisionAlert[]> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured in environment variables.");
  }
  try {
    // Handle potential data URL prefix
    let mimeType = "image/jpeg";
    let data = base64Image;

    if (base64Image.includes(';base64,')) {
      const parts = base64Image.split(';base64,');
      mimeType = parts[0].split(':')[1] || "image/jpeg";
      data = parts[1];
    }

    const watchlistContext = watchlist.length > 0 
      ? `\nCRITICAL FOCUS: The user is specifically looking for information related to these keywords: ${watchlist.join(', ')}. 
         If you find any of these keywords:
         1. Set 'isWatchlistMatch' to true for that alert.
         2. Set 'isUrgent' to true.
         3. Ensure the title clearly mentions the match.`
      : '';

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: [
        {
          parts: [
            {
              text: `Analyze this image of an information screen. 
              Target Language for output: ${targetLanguage}
              ${watchlistContext}
              
              This could be:
              - Transportation boards (Flight, Train, Bus, Subway)
              - Campus or Office announcement screens
              - Hospital or Clinic waiting room displays
              - Event schedules (Conferences, Festivals, Sports)
              - Restaurant digital menus or order status boards
              - Emergency alert screens or weather warnings
              
              Extract the most important updates for a deaf or hard-of-hearing user.
              If the screen is in a different language, TRANSLATE the content to ${targetLanguage}.
              
              Return a JSON array of alerts. Each alert should have:
              - type: 'flight', 'train', 'bus', 'campus', 'hospital', 'event', 'menu', 'emergency', or 'general'
              - title: A short summary in ${targetLanguage}
              - details: Specific info in ${targetLanguage}
              - isUrgent: boolean (true if it's a delay, immediate action, or emergency)
              - originalText: The text as it appeared on the screen (optional)
              - isWatchlistMatch: boolean (true if it matches any of the CRITICAL FOCUS keywords)
              
              If no relevant information is found, return an empty array.
              Only return the JSON array, no other text.`
            },
            {
              inlineData: {
                mimeType: mimeType,
                data: data
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Gemini returned empty text response");
    }
    
    try {
      // Clean the response text in case it has markdown blocks
      const cleanedText = text.replace(/```json\n?|\n?```/g, '').trim();
      return JSON.parse(cleanedText);
    } catch (e) {
      console.error("Failed to parse Gemini response", text);
      throw new Error("Failed to parse neural output. The response was not valid JSON.");
    }
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    throw error;
  }
}
