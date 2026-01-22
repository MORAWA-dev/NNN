
export interface NewsItem {
  title: string;
  source: string;
  url: string;
}

export interface NewsBriefing {
  headline: string;
  script: string;
  sources: NewsItem[];
  audioBase64?: string;
}

export type ProcessingStep = 'idle' | 'searching' | 'scripting' | 'synthesizing' | 'completed' | 'error';

export interface AgentStatus {
  step: ProcessingStep;
  message: string;
}
