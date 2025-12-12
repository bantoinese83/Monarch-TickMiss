import { apiClient } from "./client";
import { Payment } from "../types/models";
import { CreatePaymentIntentRequest } from "../types/api";

export async function createPaymentIntent(
  data: CreatePaymentIntentRequest
): Promise<{ clientSecret: string; paymentId: string }> {
  return apiClient.post("/payments/intent", data);
}

export async function getPayment(paymentId: string): Promise<Payment> {
  return apiClient.get<Payment>(`/payments/${paymentId}`);
}

