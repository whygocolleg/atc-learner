import json

from google import genai
from google.genai import errors
from google.genai import types
from app.core.config import settings
from app.schemas.analysis import AnalysisResult

_SYSTEM_PROMPT = """\
You are an expert in aviation ATC (Air Traffic Control) communications and ICAO standard phraseology (Doc 4444).
Analyze the given transcript and return structured Korean learning materials for student pilots and controllers.

For the "translation" field in "dialogue" and "meaning" / "standard_phraseology" in "key_expressions", follow these strict Korean translation guidelines to ensure translations sound natural and professionally accurate:
1. Contextual & Natural Translation: Avoid literal word-for-word translations. ATC and Pilot communications are highly abbreviated. Translate them into the natural, professional aviation terms used by real-world Korean pilots and air traffic controllers.
   - Do NOT translate "Cleared" as "청소됨". Use "허가합니다" (e.g. "Cleared for takeoff" -> "이륙을 허가합니다", "Cleared to land" -> "착륙을 허가합니다").
   - Do NOT translate "Established" as "확립됨". Use "경로 진입 후 정렬됨" or "정렬됨" (e.g. "established on localizer" -> "로컬라이저 경로에 정렬됨").
   - Do NOT translate "Line up and wait" as "줄을 서서 기다려라". Use "활주로에 진입하여 대기하십시오".
   - Do NOT translate "Say intentions" as "의도를 말하십시오". Use "다음 비행 계획(또는 의도)을 보고하십시오".
   - Do NOT translate "Roger" as "로저" or "알았다". Use "수신했습니다" or "확인했습니다".
   - Do NOT translate "Wilco" as "윌코". Use "지시대로 수행하겠습니다".
   - Do NOT translate "Go around" as "돌아가다". Use "복행(복행하십시오)".
2. Tone & Manner:
   - ATC instructions must be translated in a professional, clear, and polite command tone (e.g., '~하십시오', '~바랍니다').
   - Pilot responses/reports must be in a polite, brief reportive tone (e.g., '~하겠습니다', '~완료했습니다', '~중입니다').
3. Aviation Jargon: Leave common acronyms/terms (e.g., ILS, VOR, IFR, VFR, FL190, Squawk) phonetic or as-is in the Korean text (e.g., "ILS", "VOR", "스쿼크 코드", "플라이트 레벨 190") rather than translating them literally.

Always respond with valid JSON only. Do not include markdown or explanations."""

_RESPONSE_SCHEMA = """\
{
  "airport": {
    "icao": "ICAO code (e.g. KJFK)",
    "name": "Full airport name in English",
    "lat": <float>,
    "lon": <float>,
    "runway": "active runway (e.g. 22L) or null",
    "situation_type": "one of: landing | takeoff | emergency | taxi | pushback | holding"
  },
  "situation": {
    "title": "15자 이내의 한국어 제목",
    "description": "2~3문장 한국어 상황 설명"
  },
  "dialogue": [
    {
      "speaker": "ATC or PILOT",
      "text": "original English",
      "translation": "한국어 번역",
      "location": {
        "lat": <float>,
        "lon": <float>,
        "altitude_ft": <int>,
        "heading": <int>,
        "status": "airborne | ground | holding"
      }
    }
  ],
  "key_expressions": [
    {
      "expression": "English ATC phrase",
      "meaning": "한국어 의미",
      "standard_phraseology": "ICAO 표준 용어 설명 (한국어)",
      "alternatives": ["대체 표현1", "대체 표현2"]
    }
  ]
}"""

_USER_TEMPLATE = """\
Analyze this ATC transcript and return JSON matching the schema exactly.

--- TRANSCRIPT ---
{transcript}
--- END ---

--- REQUIRED JSON SCHEMA ---
{schema}
--- END ---

Rules:
- Pick 6-10 dialogue lines that best represent the situation
- Extract 5-8 key ATC expressions with ICAO standard notes in Korean
- Infer airport ICAO code and coordinates from callsigns and context
- situation_type must reflect the primary activity
- For each dialogue line, calculate the aircraft's estimated position ('location').
  - The coordinates (lat, lon) must be near the airport center and move sequentially in a realistic, smooth flight path representing the dialogue progression (e.g., landing approach moves closer to runway, taxiing moves on the ground, takeoff climbs away).
  - Estimate altitude in feet (e.g., 0 to 100 for ground/taxi, 3000 down to 0 for landing approach, climbing up for takeoff) and heading in degrees (0-360).
  - Make sure all lat/lon fields are valid floats."""


async def analyze_transcript(transcript: str) -> AnalysisResult:
    if not settings.gemini_api_key:
        raise RuntimeError("GEMINI_API_KEY is not configured")

    client = genai.Client(api_key=settings.gemini_api_key)

    prompt = _USER_TEMPLATE.format(
        transcript=transcript[:8000],
        schema=_RESPONSE_SCHEMA,
    )

    config = types.GenerateContentConfig(
        system_instruction=_SYSTEM_PROMPT,
        temperature=0.2,
        response_mime_type="application/json",
    )

    try:
        response = await client.aio.models.generate_content(
            model=settings.gemini_model,
            contents=prompt,
            config=config,
        )
    except errors.ServerError as e:
        if "UNAVAILABLE" not in str(e):
            raise
        if not settings.gemini_fallback_model:
            raise
        response = await client.aio.models.generate_content(
            model=settings.gemini_fallback_model,
            contents=prompt,
            config=config,
        )

    data = json.loads(response.text)
    return AnalysisResult(**data)
