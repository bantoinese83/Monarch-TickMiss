import { useMutation, useQuery } from "@tanstack/react-query";
import { createPaymentIntent, getPayment } from "../api/payments";
import { CreatePaymentIntentRequest } from "../types/api";

export function usePayment(paymentId: string | null) {
  return useQuery({
    queryKey: ["payment", paymentId],
    queryFn: () => getPayment(paymentId!),
    enabled: !!paymentId,
    refetchInterval: (query) => {
      // Poll if payment is pending
      const data = query.state.data;
      return data?.status === "pending" ? 2000 : false;
    },
  });
}

export function useCreatePaymentIntent() {
  return useMutation({
    mutationFn: (data: CreatePaymentIntentRequest) => createPaymentIntent(data),
  });
}

