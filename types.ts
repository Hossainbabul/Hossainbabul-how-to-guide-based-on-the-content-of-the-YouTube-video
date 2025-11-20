export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface GuideContent {
  markdown: string;
  sourceUrl: string;
  timestamp: number;
  groundingSources?: {
    uri: string;
    title: string;
  }[];
}

export interface AlertProps {
  type: 'error' | 'info';
  message: string;
}
