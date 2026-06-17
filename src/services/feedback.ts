import { apiClient } from "@/lib/axios";
import type { FeedbackPayload } from "@/services/schemas/feedback";
import type { Feedback } from "@/types/feedback";

export const submitFeedback = async (feedback: Feedback): Promise<void> => {
  await apiClient.post<void, FeedbackPayload>(
    `/feedback?trace_id=${feedback.traceId}`,
    {
      is_helpful: feedback.isHelpful,
      rationale: feedback.rationale,
    },
  );
};
