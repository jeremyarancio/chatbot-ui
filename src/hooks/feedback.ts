import { submitFeedback } from "@/services/feedback";
import type { Feedback } from "@/types/feedback";
import { useMutation } from "@tanstack/react-query";

export const useFeedback = () => {
  return useMutation({
    mutationFn: (feedback: Feedback) => submitFeedback(feedback),
  });
};
