from pydantic import BaseModel
from typing import Optional


class AnalyzeRequest(BaseModel):
    youtube_url: str


class AirportInfo(BaseModel):
    icao: str
    name: str
    lat: float
    lon: float
    runway: Optional[str] = None
    situation_type: str  # landing | takeoff | emergency | taxi | pushback | holding


class DialogueLocation(BaseModel):
    lat: float
    lon: float
    altitude_ft: int
    heading: int
    status: str  # airborne | ground | holding


class DialogueLine(BaseModel):
    speaker: str  # ATC | PILOT
    text: str
    translation: str
    location: Optional[DialogueLocation] = None


class KeyExpression(BaseModel):
    expression: str
    meaning: str
    standard_phraseology: str
    alternatives: list[str]


class Situation(BaseModel):
    title: str
    description: str


class AnalysisResult(BaseModel):
    airport: AirportInfo
    situation: Situation
    dialogue: list[DialogueLine]
    key_expressions: list[KeyExpression]


class AnalyzeResponse(BaseModel):
    status: str
    video_id: str
    result: AnalysisResult
