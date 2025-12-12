import { apiClient } from "./client";
import { LetterDraft } from "../types/models";
import {
  CreateLetterDraftRequest,
  UpdateLetterAnswersRequest,
} from "../types/api";

export async function createLetterDraft(
  data: CreateLetterDraftRequest
): Promise<LetterDraft> {
  return apiClient.post<LetterDraft>("/letter-drafts", data);
}

export async function updateLetterAnswers(
  draftId: string,
  data: UpdateLetterAnswersRequest
): Promise<LetterDraft> {
  return apiClient.put<LetterDraft>(
    `/letter-drafts/${draftId}/answers`,
    data
  );
}

export async function generateLetter(draftId: string): Promise<LetterDraft> {
  return apiClient.post<LetterDraft>(`/letter-drafts/${draftId}/generate`);
}

export async function getLetterDraft(draftId: string): Promise<LetterDraft> {
  return apiClient.get<LetterDraft>(`/letter-drafts/${draftId}`);
}

export async function exportLetterPDF(draftId: string): Promise<{ url: string }> {
  return apiClient.post<{ url: string }>(`/letter-drafts/${draftId}/export/pdf`);
}

export async function emailLetter(
  draftId: string,
  email: string
): Promise<void> {
  return apiClient.post(`/letter-drafts/${draftId}/email`, { email });
}

