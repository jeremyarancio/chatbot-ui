export type Role = "user" | "assistant";

export type Metadata = {
  verifiedPublished?: boolean;
  documentType?: string;
  responsibleForUpdate: string[];
  updateIntervalDays?: number;
  region?: string;
};

export type SourceDocument = {
  sharepointId: string;
  filename: string;
  fileUri: string;
  createdAt: Date;
  updatedAt: Date;
  metadata: Metadata;
};

export type Message = {
  role: Role;
  content: string;
  timestamp: Date;
  sources: SourceDocument[];
  traceId?: string;
  agentChoice?: string;
};

export type Chat = {
  chatId: string;
  title: string;
  lastUpdated: Date;
};
