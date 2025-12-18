
export enum SentimentType {
  POSITIVE = 'Positive',
  NEGATIVE = 'Negative',
  NEUTRAL = 'Neutral',
}

export interface KeywordDetail {
  text: string;
  sentiment: SentimentType;
}

export interface AnalysisResult {
  id: string;
  text: string;
  source: string;       // New: Tracks the origin (filename or 'Manual Input')
  sentiment: SentimentType;
  confidence: number;
  keywords: KeywordDetail[];
  emotion: string;      
  emotionEmoji: string; 
  explanation: string;  
  isSarcastic: boolean; 
  timestamp: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  fill: string;
}

export interface BatchProgress {
  total: number;
  processed: number;
  errors: number;
  isProcessing: boolean;
}

export interface ErrorDetails {
  title: string;
  message: string;
  solution?: string;
  code?: string;
  status?: number;
}

export type InputMode = 'single' | 'batch';
export type FilterType = 'ALL' | SentimentType;
