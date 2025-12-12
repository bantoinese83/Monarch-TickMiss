import { useQuery } from "@tanstack/react-query";
import { getTemplateQuestionnaire } from "../api/templates";
import { Questionnaire, QuestionnaireAnswers } from "../types/models";
import { storage } from "../utils/storage";

const ANSWERS_STORAGE_KEY = (draftId: string) => `questionnaire_answers_${draftId}`;

export function useQuestionnaire(templateId: string | null) {
  return useQuery({
    queryKey: ["questionnaire", templateId],
    queryFn: () => getTemplateQuestionnaire(templateId!),
    enabled: !!templateId,
    retry: 1,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useQuestionnaireAnswers(draftId: string | null) {
  return useQuery({
    queryKey: ["questionnaireAnswers", draftId],
    queryFn: async () => {
      if (!draftId) return null;
      return await storage.get<QuestionnaireAnswers>(
        ANSWERS_STORAGE_KEY(draftId)
      );
    },
    enabled: !!draftId,
  });
}

export async function saveQuestionnaireAnswers(
  draftId: string,
  answers: Partial<QuestionnaireAnswers>
): Promise<void> {
  const existing = await storage.get<QuestionnaireAnswers>(
    ANSWERS_STORAGE_KEY(draftId)
  );
  await storage.set(ANSWERS_STORAGE_KEY(draftId), {
    ...existing,
    ...answers,
  } as QuestionnaireAnswers);
}

