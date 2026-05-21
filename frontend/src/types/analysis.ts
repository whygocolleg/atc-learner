export type SituationType =
  | 'landing'
  | 'takeoff'
  | 'emergency'
  | 'taxi'
  | 'pushback'
  | 'holding';

export interface AirportInfo {
  icao: string;
  name: string;
  lat: number;
  lon: number;
  runway: string | null;
  situation_type: SituationType;
}

export interface DialogueLocation {
  lat: number;
  lon: number;
  altitude_ft: number;
  heading: number;
  status: 'airborne' | 'ground' | 'holding';
}

export interface DialogueLine {
  speaker: 'ATC' | 'PILOT';
  text: string;
  translation: string;
  location?: DialogueLocation;
}

export interface KeyExpression {
  expression: string;
  meaning: string;
  standard_phraseology: string;
  alternatives: string[];
}

export interface Situation {
  title: string;
  description: string;
}

export interface AnalysisResult {
  airport: AirportInfo;
  situation: Situation;
  dialogue: DialogueLine[];
  key_expressions: KeyExpression[];
}

export interface AnalyzeResponse {
  status: string;
  video_id: string;
  result: AnalysisResult;
}
