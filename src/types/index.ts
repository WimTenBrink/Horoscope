/**
 * @license
 * MIT - Created by Katje B.V. (Knowledge And Technology Joyfully Engaged)
 */

export enum JobPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
}

export enum JobStatus {
  PENDING = 'pending',
  RUNNING = 'running',
  DONE = 'done',
  FAILED = 'failed',
}

export interface Job {
  id: string;
  name: string;
  priority: JobPriority;
  status: JobStatus;
  timestamp: number;
  rawRequest?: string;
  rawResponse?: string;
  result?: any;
  error?: string;
  inputData?: any;
}

export interface Horoscope {
  sign: string;
  prediction: string;
  timestamp: number;
  image?: string;
}

export interface LogEntry {
  id: string;
  timestamp: number;
  level: 'info' | 'warn' | 'error';
  title: string;
  details: string;
}

export interface AppState {
  horoscopes: Horoscope[];
  lastUpdate: number;
  jobs: Job[];
  logs: LogEntry[];
  isPaused: boolean;
  leftSidebarItems: string[];
  rightSidebarItems: string[];
}
