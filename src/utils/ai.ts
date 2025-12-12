import { GoogleGenAI, Type } from "@google/genai";
import { TicketDetails, ViolationType, QuestionnaireAnswers } from "../types/models";
import { GOOGLE_GENAI_API_KEY } from "../config/env";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: GOOGLE_GENAI_API_KEY });

// Helper to convert file URI to base64 (for React Native)
export const fileUriToBase64 = async (uri: string): Promise<string> => {
  const response = await fetch(uri);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1] || base64String;
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

// Helper to get MIME type from URI
const getMimeType = (uri: string): string => {
  if (uri.endsWith('.pdf')) return 'application/pdf';
  if (uri.endsWith('.png')) return 'image/png';
  if (uri.endsWith('.jpg') || uri.endsWith('.jpeg')) return 'image/jpeg';
  return 'image/jpeg'; // default
};

export const extractTicketInfo = async (fileUri: string): Promise<TicketDetails> => {
  if (!GOOGLE_GENAI_API_KEY) {
    throw new Error("API Key is missing. Please set GOOGLE_GENAI_API_KEY in your environment.");
  }

  const base64Data = await fileUriToBase64(fileUri);
  const mimeType = getMimeType(fileUri);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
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
            - violationType (Must be one of: "Parking", "Moving", "Other")`
          }
        ]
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
              enum: [ViolationType.PARKING, ViolationType.MOVING, ViolationType.OTHER] 
            },
          },
          required: ["jurisdiction", "violationType"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as TicketDetails;
  } catch (error) {
    console.error("Extraction error:", error);
    // Fallback to empty details if extraction fails so user can manually enter
    return {
      citationNumber: '',
      violationDate: '',
      fineAmount: '',
      jurisdiction: '',
      violationCode: '',
      violationDescription: '',
      violationType: ViolationType.PARKING
    };
  }
};

export const generateDisputeLetter = async (
  ticket: TicketDetails,
  answers: QuestionnaireAnswers
): Promise<{ letter: string; instructions: string[] }> => {
  if (!GOOGLE_GENAI_API_KEY) {
    throw new Error("API Key is missing. Please set GOOGLE_GENAI_API_KEY in your environment.");
  }

  const prompt = `
    Write a formal, professional traffic ticket dispute letter based on the following information.
    
    TICKET DETAILS:
    - Jurisdiction: ${ticket.jurisdiction}
    - Citation Number: ${ticket.citationNumber}
    - Date: ${ticket.violationDate}
    - Fine: ${ticket.fineAmount}
    - Code: ${ticket.violationCode}
    - Description: ${ticket.violationDescription}
    - Type: ${ticket.violationType}

    DEFENSE CONTEXT:
    - Reason: ${answers.defenseReason}
    - Evidence: ${answers.evidenceDescription}
    - Situation: ${answers.situationContext}
    - Prior Offenses: ${answers.hasPriorOffenses ? "Yes" : "No (First time offense)"}

    INSTRUCTIONS:
    1. Structure the letter formally with placeholders for Name, Address, City, State, Zip, Date at the top.
    2. Address it to the "Clerk of Courts" or "Adjudication Office" or appropriate authority for ${ticket.jurisdiction}.
    3. The tone should be respectful, factual, and firm.
    4. Clearly state the request (dismissal, reduction, or warning).
    5. Do not invent facts not provided.
    
    ALSO GENERATE 3-5 SHORT, ACTIONABLE NEXT STEPS/INSTRUCTIONS for the user to follow to mail this.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            text: prompt
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            letter: { 
              type: Type.STRING, 
              description: "The full body of the dispute letter, formatted with newlines." 
            },
            instructions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "A list of specific next steps for the user."
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Generation error:", error);
    throw new Error("Failed to generate letter");
  }
};

