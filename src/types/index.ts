export interface NCMResult {
  ncm_code: string;
  description: string;
  score: number;
}

export interface WebhookResponse {
  success: boolean;
  data?: NCMResult[];
  error?: string;
}
