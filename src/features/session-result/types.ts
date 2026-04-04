export type MomentType = 'positive' | 'negative';

export interface KeyMoment {
  timestamp:   string;
  description: string;
  type:        MomentType;
}

export interface SmartSummary {
  whatWorkedWell:   string[];
  overallTakeaways: string[];
}

export interface SessionResult {
  questionId:           string;
  questionText:         string;
  companyName:          string;
  companyLogoUrl:       string;
  audioDurationSeconds: number;
  smartSummary:         SmartSummary;
  keyMoments:           KeyMoment[];
}
