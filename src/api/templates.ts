import { apiClient } from "./client";
import { Questionnaire, SubmissionRule } from "../types/models";

export async function getTemplateQuestionnaire(
  templateId: string
): Promise<Questionnaire> {
  try {
    return await apiClient.get<Questionnaire>(
      `/templates/${templateId}/questionnaire`
    );
  } catch (error: any) {
    console.error("Failed to fetch questionnaire:", error);
    throw new Error(
      `Failed to load questionnaire for template ${templateId}. ${error.message || ""}`
    );
  }
}

export async function getTemplateSubmissionRules(
  templateId: string | null | undefined
): Promise<SubmissionRule[]> {
  if (!templateId) {
    return Promise.resolve([]);
  }
  return apiClient.get<SubmissionRule[]>(
    `/templates/${templateId}/submission-rules`
  );
}

