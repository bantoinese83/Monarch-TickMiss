import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createLetterDraft,
  updateLetterAnswers,
  generateLetter,
  getLetterDraft,
  exportLetterPDF,
  emailLetter,
} from "../api/letterDrafts";
import { LetterDraft, QuestionnaireAnswers } from "../types/models";
import { CreateLetterDraftRequest, UpdateLetterAnswersRequest } from "../types/api";

export function useLetterDraft(draftId: string | null) {
  return useQuery({
    queryKey: ["letterDraft", draftId],
    queryFn: () => getLetterDraft(draftId!),
    enabled: !!draftId,
  });
}

export function useCreateLetterDraft() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateLetterDraftRequest) => createLetterDraft(data),
    onSuccess: (draft) => {
      queryClient.setQueryData(["letterDraft", draft.id], draft);
    },
  });
}

export function useUpdateLetterAnswers() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      draftId,
      answers,
    }: {
      draftId: string;
      answers: UpdateLetterAnswersRequest["answers"];
    }) => updateLetterAnswers(draftId, { answers }),
    onSuccess: (draft) => {
      queryClient.setQueryData(["letterDraft", draft.id], draft);
    },
  });
}

export function useGenerateLetter() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (draftId: string) => generateLetter(draftId),
    onSuccess: (draft) => {
      queryClient.setQueryData(["letterDraft", draft.id], draft);
    },
  });
}

export function useExportLetterPDF() {
  return useMutation({
    mutationFn: (draftId: string) => exportLetterPDF(draftId),
  });
}

export function useEmailLetter() {
  return useMutation({
    mutationFn: ({ draftId, email }: { draftId: string; email: string }) =>
      emailLetter(draftId, email),
  });
}

