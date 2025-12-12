import dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI, Type } from "@google/genai";
import { markdownToTxt } from "markdown-to-txt";
import { Ticket, Template, QuestionnaireAnswers } from "../types";

const API_KEY = process.env.GOOGLE_GENAI_API_KEY || "";

if (!API_KEY) {
  console.warn("Warning: GOOGLE_GENAI_API_KEY not set. Letter generation will not work.");
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export async function generateLetter(
  ticket: Ticket,
  answers: QuestionnaireAnswers,
  template: Template
): Promise<{ letter: string; instructions: string[] }> {
  if (!ai) {
    throw new Error("Letter generation service not configured. Please set GOOGLE_GENAI_API_KEY.");
  }

  // For development: if quota is exceeded, return a mock response
  // Set USE_MOCK_LETTER=true in .env to enable
  if (process.env.NODE_ENV === "development" && process.env.USE_MOCK_LETTER === "true") {
    console.log("Using mock letter generation (development mode)");
    return {
      letter: `[Your Name]
[Your Address]
[City, State ZIP Code]
[Date]

${template.staticPhrases.introHint}

Citation Number: ${ticket.fields.citationNumber || "N/A"}
Date of Violation: ${ticket.fields.violationDate || ticket.fields.issueDate || "N/A"}
Location: ${ticket.fields.locationText || "N/A"}

I am writing to respectfully contest the above-referenced citation. ${answers.situationContext || "The circumstances surrounding this citation warrant review."}

${answers.defenseReason ? `Primary reason for dispute: ${answers.defenseReason}` : ""}

${answers.evidenceDescription ? `Evidence: ${answers.evidenceDescription}` : ""}

${answers.hasPriorOffenses === false ? "This is my first offense." : ""}

${template.staticPhrases.requestDismissalHint}

Thank you for your consideration.

Respectfully,
[Your Name]`,
      instructions: [
        "Print this letter on standard 8.5x11 paper",
        "Sign the letter at the bottom",
        "Make a copy of your ticket",
        "Mail via certified mail to the address provided",
        "Keep a copy for your records"
      ],
    };
  }

  // Build prompt from template configuration
  const prompt = buildPrompt(ticket, answers, template);

  try {
    console.log("Calling Google GenAI API with model: gemini-2.5-flash-lite");
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            letter: {
              type: Type.STRING,
              description: "The full body of the dispute letter, formatted with newlines.",
            },
            instructions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A list of specific next steps for the user.",
            },
          },
        },
      },
    });

    const text = response.text;
    if (!text) {
      console.error("No text in response:", response);
      throw new Error("No response text from AI");
    }

    console.log("Received response, parsing JSON...");
    const parsed = JSON.parse(text);
    
    // Validate response structure
    if (!parsed.letter) {
      console.error("Invalid response - missing letter:", parsed);
      throw new Error("AI response missing letter field");
    }
    
    if (!parsed.instructions || !Array.isArray(parsed.instructions)) {
      console.warn("Response missing instructions array, using empty array");
      parsed.instructions = [];
    }

    // Convert markdown to plain text for the letter
    let cleanLetter = parsed.letter;
    try {
      // Remove markdown syntax while preserving structure
      cleanLetter = markdownToTxt(parsed.letter, {
        preserveNewlines: true,
        gfm: true,
      });
      
      // Clean up any remaining markdown artifacts
      cleanLetter = cleanLetter
        .replace(/\*\*(.*?)\*\*/g, '$1') // Remove bold
        .replace(/\*(.*?)\*/g, '$1') // Remove italic
        .replace(/\[(.*?)\]\(.*?\)/g, '$1') // Remove links, keep text
        .replace(/^#{1,6}\s+/gm, '') // Remove headers
        .replace(/`(.*?)`/g, '$1') // Remove inline code
        .replace(/```[\s\S]*?```/g, '') // Remove code blocks
        .replace(/^\s*[-*+]\s+/gm, '') // Remove list markers
        .replace(/^\s*\d+\.\s+/gm, '') // Remove numbered list markers
        .trim();
      
      console.log("Converted markdown to plain text");
    } catch (error) {
      console.warn("Failed to convert markdown, using original text:", error);
      // If conversion fails, use original but try basic cleanup
      cleanLetter = parsed.letter
        .replace(/\*\*/g, '')
        .replace(/\*/g, '')
        .replace(/`/g, '')
        .replace(/\[(.*?)\]\(.*?\)/g, '$1');
    }

    // Clean up instructions array (remove markdown from each instruction)
    const cleanInstructions = parsed.instructions.map((inst: string) => {
      try {
        return markdownToTxt(inst, { preserveNewlines: false })
          .replace(/\*\*/g, '')
          .replace(/\*/g, '')
          .replace(/`/g, '')
          .trim();
      } catch {
        return inst.replace(/\*\*/g, '').replace(/\*/g, '').replace(/`/g, '').trim();
      }
    });

    return {
      letter: cleanLetter,
      instructions: cleanInstructions,
    };
  } catch (error: any) {
    console.error("Generation error:", error);
    console.error("Error message:", error.message);
    console.error("Error stack:", error.stack);
    
    // Provide more helpful error messages
    if (error.message?.includes("API key") || error.message?.includes("401")) {
      throw new Error("Google GenAI API key is invalid or not set");
    }
    if (error.message?.includes("quota") || error.message?.includes("429") || error.status === 429) {
      // Extract retry delay if available
      let retryMessage = "API quota exceeded. Please try again later.";
      try {
        const errorData = typeof error.message === 'string' ? JSON.parse(error.message) : error.message;
        if (errorData?.error?.details) {
          const retryInfo = errorData.error.details.find((d: any) => d['@type']?.includes('RetryInfo'));
          if (retryInfo?.retryDelay) {
            const seconds = Math.ceil(parseFloat(retryInfo.retryDelay));
            retryMessage = `API quota exceeded. Please wait ${seconds} seconds and try again.`;
          }
        }
      } catch (e) {
        // Ignore parsing errors
      }
      throw new Error(retryMessage);
    }
    if (error.message?.includes("model") || error.message?.includes("404")) {
      throw new Error("AI model not found. Please check model name.");
    }
    if (error instanceof SyntaxError) {
      throw new Error(`Failed to parse AI response: ${error.message}`);
    }
    
    throw new Error(`Failed to generate letter: ${error.message || "Unknown error"}`);
  }
}

function buildPrompt(
  ticket: Ticket,
  answers: QuestionnaireAnswers,
  template: Template
): string {
  const ticketDetails = `
TICKET DETAILS:
- Jurisdiction: ${ticket.fields.locationText || "Unknown"}
- Citation Number: ${ticket.fields.citationNumber || "N/A"}
- Date: ${ticket.fields.violationDate || ticket.fields.issueDate || "N/A"}
- Fine: ${ticket.fields.fineAmount || "N/A"} ${ticket.fields.currency || "USD"}
- Code: ${ticket.fields.violationCode || "N/A"}
- Description: ${ticket.fields.violationDescription || "N/A"}
- Type: ${ticket.type}
`;

  const defenseContext = `
DEFENSE CONTEXT:
- Reason: ${answers.defenseReason || answers.circumstances?.primaryReason || "Not specified"}
- Evidence: ${answers.evidenceDescription || answers.evidence?.description || "None provided"}
- Situation: ${answers.situationContext || answers.circumstances?.details || "Not specified"}
- Prior Offenses: ${answers.hasPriorOffenses === false ? "No (First time offense)" : "Yes"}
`;

  const instructions = `
INSTRUCTIONS:
1. Structure the letter formally with placeholders for Name, Address, City, State, Zip, Date at the top.
2. Address it to the "Clerk of Courts" or "Adjudication Office" or appropriate authority.
3. The tone should be ${template.promptConfig.style}, respectful, factual, and firm.
4. Follow these sections: ${template.promptConfig.requiredSections.join(", ")}.
5. ${template.staticPhrases.introHint}
6. Clearly state the request (dismissal, reduction, or warning).
7. Do not invent facts not provided.
${template.promptConfig.includeHardshipSection ? "- Include a hardship section if relevant." : ""}
${template.promptConfig.includeFirstOffenseMention ? "- Mention if this is a first offense." : ""}

ALSO GENERATE 3-5 SHORT, ACTIONABLE NEXT STEPS/INSTRUCTIONS for the user to follow to mail this.
`;

  return `
Write a formal, professional traffic ticket dispute letter based on the following information.

${ticketDetails}

${defenseContext}

${instructions}
`;
}

