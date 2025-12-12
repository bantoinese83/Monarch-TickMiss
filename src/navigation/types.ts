export type RootStackParamList = {
  Welcome: undefined;
  RegionSelect: undefined;
  Disclaimer: undefined;
  TicketType: undefined;
  TicketUpload: { ticketId: string };
  TicketReview: { ticketId: string };
  Questionnaire: { ticketId: string; templateId: string };
  ReviewAnswers: { ticketId: string; templateId: string; answers: any };
  LetterPreview: { draftId: string };
  SubmissionInstructions: { draftId: string };
  Paywall: { draftId: string };
  Checkout: { draftId: string; planType: string };
  Success: { draftId: string; paymentId: string };
  Login: undefined;
};

