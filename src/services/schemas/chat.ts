import type { Role } from "@/types/chat";

// type Citation = {
//   number: number;
//   document_id: string;
// };

export type MessageSchema = {
  role: Role;
  content: string;
  timestamp: Date;
  // citations: Citation[];
  message_id: string;
  trace_id?: string;
};

export type ChatSchema = {
  conversation_id: string;
  title: string;
  last_updated: string;
};
