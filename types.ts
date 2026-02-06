
export enum MemoryType {
  IMAGE = 'image',
  AUDIO = 'audio',
  TEXT = 'text',
  PDF = 'pdf'
}

export interface Memory {
  id: string;
  type: MemoryType;
  content: string; // Base64 or raw text
  fileName: string;
  mimeType: string;
  timestamp: number;
  tags?: string[];
  transcription?: string;
}

export interface InsightCard {
  id: string;
  title: string;
  category: 'Mental Health' | 'Productivity' | 'Learning' | 'Social' | 'General';
  description: string;
  icon: string;
  importance: 'low' | 'medium' | 'high';
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
