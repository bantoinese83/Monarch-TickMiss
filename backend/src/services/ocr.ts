import dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI, Type } from "@google/genai";
import { TicketDetails, ViolationType } from "../types";

const API_KEY = process.env.GOOGLE_GENAI_API_KEY || "";

if (!API_KEY) {
  console.warn("Warning: GOOGLE_GENAI_API_KEY not set. OCR will not work.");
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export async function extractTicketInfo(
  base64Data: string,
  mimeType: string
): Promise<TicketDetails> {
  if (!ai) {
    throw new Error("OCR service not configured. Please set GOOGLE_GENAI_API_KEY.");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data,
            },
          },
          {
            text: `Analyze this image of a traffic/parking ticket. Extract the following details into a strict JSON object. 
            If a field is not visible or unclear, use an empty string.
            
            Fields required:
            - citationNumber
            - violationDate (YYYY-MM-DD format if possible)
            - fineAmount (just the number and currency symbol)
            - jurisdiction (City, State, or Issuing Authority)
            - violationCode
            - violationDescription
            - violationType (Must be one of: "Parking", "Moving", "Other")`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            citationNumber: { type: Type.STRING },
            violationDate: { type: Type.STRING },
            fineAmount: { type: Type.STRING },
            jurisdiction: { type: Type.STRING },
            violationCode: { type: Type.STRING },
            violationDescription: { type: Type.STRING },
            violationType: {
              type: Type.STRING,
              enum: [ViolationType.PARKING, ViolationType.MOVING, ViolationType.OTHER],
            },
          },
          required: ["jurisdiction", "violationType"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as TicketDetails;
  } catch (error) {
    console.error("Extraction error:", error);
    throw new Error("Failed to extract ticket information");
  }
}

