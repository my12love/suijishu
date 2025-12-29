
export interface GenerationConfig {
  min: number;
  max: number;
  count: number;
  allowDuplicates: boolean;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  numbers: number[];
  config: GenerationConfig;
}
