export type QueryPayload = {
  prompt: string;
  conversation_id: string;
  document_ids: string[];
};

export type Metadata = {
  verified_published?: boolean;
  document_type?: string;
  responsibles_for_update: string[];
  update_interval_days?: number;
  region?: string;
};

export type SourceDocument = {
  sharepoint_id: string;
  filename: string;
  file_uri: string;
  created_at: string;
  updated_at: string;
  metadata: Metadata;
};

export type AssistantStreamEvent =
  | { event: "token"; data: string }
  | {
      event: "metadata";
      trace_id: string;
      agent_choice: string;
      documents: SourceDocument[];
    }
  | {
      event: "replace";
      content: string;
    }
  | { event: "done" };
